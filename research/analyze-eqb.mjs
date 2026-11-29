
const SOURCE = "44fey/sat-practice-tool@97931c6ae63c9151b307ec5296e07f5b812c350d";
const RULES = {
  unsupported_claim: /(?:not (?:supported|mentioned|stated|established)|(?:no|nothing in the) (?:basis|evidence|text|passage)|never (?:states|mentions|suggests|says)|goes beyond|step too far)/i,
  wrong_relationship: /(?:cause.and.effect|causal|correlat|contrast|concession|restatement|alternative explanation|overgeneraliz|contradict)/i,
  scope_or_relevance: /(?:irrelevant|not relevant|does not address|doesn't address|unrelated|not the focus|rhetorical goal|intended audience|generaliz)/i,
  context_definition: /(?:in this context|means |meaning of|synonym|definition of)/i,
  grammar_agreement: /(?:subject.verb agreement|agrees? in number|singular subject|plural subject)/i,
  punctuation_clause: /(?:independent clause|dependent clause|comma splice|semicolon|nonessential|essential information|matching punctuation|colon|dash)/i,
  tense_modifier_pronoun: /(?:verb tense|modifier|pronoun|antecedent|possessive|parallel structure)/i,
  equation_structure: /(?:discriminant|exactly one solution|no solution|infinitely many solutions|elimination method|equivalent equations)/i,
  functions_and_graphs: /(?:slope.intercept|y.intercept|x.intercept|vertex|axis of symmetry|maximum or minimum|function notation|line of best fit)/i,
  algebra_manipulation: /(?:substitut|factori[sz]|expand|complete the square|combining like terms|properties of exponents|divide both sides|dividing both sides)/i,
  proportional_units: /(?:ratio|proportion|unit conversion|per unit|percent increase|percent decrease|scale factor|density)/i,
  conditional_denominator: /(?:conditional probability|given that the .*? (?:is|was|are)|divid\w* by the total number)/i,
  statistics: /(?:margin of error|random sample|random assignment|standard deviation|median|mean of|population|distribution)/i,
  geometry: /(?:pythagorean|similar triangles|similar figures|congruent|supplementary|complementary|radius|diameter|circumference|volume formula|area formula|vertical angle|parallel lines)/i,
  generic_math_error: /(?:conceptual or calculation errors|calculation errors or misreading|conceptual errors|error in calculating)/i
};
function plain(value) {
 if(typeof value!=="string")return "";
 return value.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi," ").replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi," ").replace(/<[^>]*>/g," ").replace(/&(?:nbsp|ensp|emsp);/gi," ").replace(/&(?:rsquo|apos|lsquo);|&#39;/gi,"'").replace(/&(?:ldquo|rdquo|quot);/gi,'"').replace(/&(?:mdash|ndash);/gi,"-").replace(/\s+/g," ").trim();
}
function explanation(doc) {
 let d=doc?.detail??{};
 let r=d.rationale??d.answer?.rationale??d.answer?.explanation;
 if(Array.isArray(r))r=r.filter(x=>typeof x==="string").join(" ");
 return plain(r);
}
function itemFormat(doc) {
 let d=doc?.detail??{};
 if(Array.isArray(d.answerOptions)&&d.answerOptions.length)return "multiple_choice";
 if(Array.isArray(d.answer?.choices)&&d.answer.choices.length)return "multiple_choice";
 if(d.answer?.style && /(?:multiple|choice|select)/i.test(String(d.answer.style)))return "multiple_choice";
 if(/(?:spr|student.produced|grid|numeric|fill)/i.test(String(d.type??d.answer?.style??"")))return "student_response";
 return "unknown";
}
function group(){return {indexed:0,read:0,rationales:0,missing:0,invalid:0,modern:0,legacy:0,other_source:0,multiple_choice:0,student_response:0,unknown:0,rationale_words:0,reason_flags:{},pattern_hits:Object.fromEntries(Object.keys(RULES).map(k=>[k,0]))}}
function add(g,doc,error) {
 g.indexed++;
 if(error){g[error]++;return}
 g.read++;
 const source=doc.source==="modern"?"modern":doc.source==="legacy"?"legacy":"other_source";g[source]++;
 g[itemFormat(doc)]++;
 const r=explanation(doc);if(!r)return;
 g.rationales++;g.rationale_words+=r.split(/\s+/).length;
 const explicit=/\b(?:choice[s]? [A-D](?:, [A-D])*(?: and [A-D])? (?:is|are) incorrect|incorrect answer)\b/i.test(r);
 const generic=RULES.generic_math_error.test(r);
 for(const k of [explicit?"explicit_distractor_discussion":"no_explicit_distractor_discussion",generic?"generic_error_wording":"no_generic_error_wording"])g.reason_flags[k]=(g.reason_flags[k]??0)+1;
 for(const [k,re] of Object.entries(RULES))if(re.test(r))g.pattern_hits[k]++;
}
function summarize(rows) {
 const totals=group(),sections={},groups={};
 const ids=new Set();let duplicate_ids=0;
 for(const {section,meta,doc,error} of rows){
  if(ids.has(meta.questionId))duplicate_ids++;ids.add(meta.questionId);
  const k=section+" | "+String(meta.skill_desc??"unknown").trim().toLowerCase()+" | "+String(meta.difficulty??"?");
  const sectionGroup=sections[section]??=group(),skillGroup=groups[k]??=group();
  add(totals,doc,error);add(sectionGroup,doc,error);add(skillGroup,doc,error);
 }
 return {source:SOURCE,unique_ids:ids.size,duplicate_ids,totals,sections,groups,method:"Item-level regex presence in explanation text, multi-label; not a semantic classification or estimated trap frequency. No source content or item-level identifiers output.",patterns:Object.keys(RULES)};
}

import fs from "node:fs";
import path from "node:path";
const root=process.argv[2], out=process.argv[3]??"research/generated";
if(!root)throw Error("Usage: node research/analyze-eqb.mjs SNAPSHOT_ROOT OUTPUT_DIR");
const rows=[];
for(const section of ["reading","math"]){
 const index=JSON.parse(fs.readFileSync(path.join(root,"data",section,"index.json"),"utf8"));
 for(const meta of index){
  const id=meta.questionId||meta.external_id;
  if(!/^[a-zA-Z0-9_-]+$/.test(id??"")){rows.push({section,meta,error:"invalid"});continue}
  try{
   const doc=JSON.parse(fs.readFileSync(path.join(root,"data",section,"questions",id+".json"),"utf8"));
   if(!doc?.detail||typeof doc.detail!=="object"||(doc.meta?.questionId&&doc.meta.questionId!==meta.questionId)){rows.push({section,meta,error:"invalid"});continue}
   rows.push({section,meta,doc});
  }catch(e){rows.push({section,meta,error:e.code==="ENOENT"?"missing":"invalid"})}
 }
}
const report=summarize(rows);
fs.mkdirSync(out,{recursive:true});
fs.writeFileSync(path.join(out,"eqb-content-aggregate.json"),JSON.stringify(report,null,2)+"\n");
let csv="section,skill,difficulty,indexed,read,rationales,missing,invalid,mcq,spr,unknown,"+report.patterns.join(",")+"\n";
for(const [key,g] of Object.entries(report.groups).sort()){
 const [section,skill,difficulty]=key.split(" | ");
 csv+=[section,'"'+skill.replace(/"/g,'""')+'"',difficulty,g.indexed,g.read,g.rationales,g.missing,g.invalid,g.multiple_choice,g.student_response,g.unknown,...report.patterns.map(k=>g.pattern_hits[k])].join(",")+"\n";
}
fs.writeFileSync(path.join(out,"eqb-content-aggregate.csv"),csv);
console.log(JSON.stringify({source:SOURCE,unique:report.unique_ids,indexed:report.totals.indexed,read:report.totals.read,rationales:report.totals.rationales,missing:report.totals.missing,invalid:report.totals.invalid},null,2));
if(report.duplicate_ids||report.totals.indexed!==1422||report.totals.read!==report.totals.indexed)process.exitCode=2;
