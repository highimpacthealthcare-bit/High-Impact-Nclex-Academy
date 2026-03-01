import { useState, useEffect, useRef } from "react";

const Q = [
  // ── CARDIOVASCULAR (10) ──
  { id:1, cat:"Cardiovascular", diff:"Medium", text:"A nurse is caring for a client who has heart failure and is receiving IV furosemide. Which finding requires the nurse to notify the provider?", opts:["Urine output of 150 mL/hr","Potassium level of 3.1 mEq/L","Blood pressure of 118/76 mmHg","Weight loss of 0.5 kg in 24 hours"], correct:1, rationale:"A potassium of 3.1 mEq/L indicates hypokalemia — a dangerous side effect of furosemide that can trigger fatal cardiac dysrhythmias. Notify the provider immediately." },
  { id:2, cat:"Cardiovascular", diff:"Hard", text:"A client is admitted with suspected MI. Which laboratory value rises EARLIEST after symptom onset?", opts:["LDH","CK-MB","Troponin I","Myoglobin"], correct:3, rationale:"Myoglobin rises within 1-3 hours of myocardial injury and is the earliest marker, though not specific to the heart. Troponin rises at 3-6 hours and is the gold-standard confirmatory test." },
  { id:3, cat:"Cardiovascular", diff:"Hard", text:"A nurse is preparing to administer digoxin to a client. Which finding should cause the nurse to WITHHOLD the medication?", opts:["Heart rate of 58 bpm","Blood pressure 130/82 mmHg","Respiratory rate 18/min","Oxygen saturation 96%"], correct:0, rationale:"Digoxin is withheld when the apical pulse is below 60 bpm in adults. Bradycardia is a sign of digoxin toxicity — hold the dose and notify the provider." },
  { id:4, cat:"Cardiovascular", diff:"Easy", text:"A client with hypertension says 'I stopped my medication because my BP is now normal.' What is the nurse's best response?", opts:["That is great, your pressure is controlled now","You should continue taking the medication as prescribed","You can take it every other day instead","You only need medication when you feel symptoms"], correct:1, rationale:"Hypertension medications must be continued even when BP normalizes. Stopping abruptly can cause rebound hypertension and serious cardiovascular events." },
  { id:5, cat:"Cardiovascular", diff:"Hard", text:"A client develops a new S3 heart sound, crackles in the lungs, and dyspnea 2 days after an MI. The nurse suspects:", opts:["Pulmonary embolism","Cardiogenic shock","Left-sided heart failure","Pericarditis"], correct:2, rationale:"An S3 gallop, crackles, and dyspnea post-MI indicate left-sided heart failure. The heart can no longer pump effectively, causing fluid to back up into the lungs." },
  { id:6, cat:"Cardiovascular", diff:"Medium", text:"A client is experiencing a hypertensive crisis with BP 220/130 mmHg. Which medication does the nurse anticipate administering?", opts:["Oral metoprolol","IV nitroprusside","PO furosemide","IM hydralazine"], correct:1, rationale:"IV nitroprusside is a potent vasodilator used in hypertensive emergencies for rapid BP reduction. It requires continuous arterial monitoring due to its fast action." },
  { id:7, cat:"Cardiovascular", diff:"Easy", text:"Which position is BEST for a client experiencing acute pulmonary edema?", opts:["Supine with legs elevated","High Fowlers with legs dependent","Left lateral Sims position","Prone position"], correct:1, rationale:"High Fowlers position with legs dangling reduces venous return to the heart, decreasing preload and improving breathing in pulmonary edema." },
  { id:8, cat:"Cardiovascular", diff:"Medium", text:"A telemetry rhythm shows no P waves and an irregularly irregular rhythm. The nurse recognizes this as:", opts:["Ventricular fibrillation","Atrial fibrillation","First-degree AV block","Sinus bradycardia"], correct:1, rationale:"Atrial fibrillation is characterized by absent P waves and an irregularly irregular ventricular rhythm. Stroke risk is a major concern due to thrombus formation in the atria." },
  { id:9, cat:"Cardiovascular", diff:"Hard", text:"A client on continuous heparin infusion has an aPTT of 120 seconds (therapeutic: 60-100 sec). What is the nurse's priority action?", opts:["Increase the rate","Continue the current rate","Decrease the rate","Stop infusion and notify provider"], correct:3, rationale:"An aPTT of 120 seconds is well above therapeutic range, indicating supratherapeutic anticoagulation with high bleeding risk. Stop the infusion immediately and notify the provider." },
  { id:10, cat:"Cardiovascular", diff:"Medium", text:"A nurse is teaching a client about warfarin therapy. Which statement indicates CORRECT understanding?", opts:["I will take aspirin if I get a headache","I will keep my Vitamin K intake consistent","I will double my dose if I miss one","I can stop when I feel better"], correct:1, rationale:"Vitamin K antagonizes warfarin. Keeping Vitamin K intake consistent (not eliminating it) helps maintain a stable therapeutic INR and prevents dangerous fluctuations." },

  // ── PHARMACOLOGY (10) ──
  { id:11, cat:"Pharmacology", diff:"Medium", text:"A client is receiving IV vancomycin. The nurse notes flushing, redness, and hypotension during the infusion. What action should the nurse take FIRST?", opts:["Administer diphenhydramine IV","Stop the infusion immediately","Slow the infusion rate","Notify the healthcare provider"], correct:1, rationale:"These signs indicate Red Man Syndrome caused by rapid vancomycin infusion. The FIRST action is to STOP the infusion to prevent further histamine release, then reassess and notify the provider." },
  { id:12, cat:"Pharmacology", diff:"Easy", text:"A postoperative client reports pain 8/10. Morphine IV PRN is ordered. Which parameter should the nurse assess FIRST?", opts:["Blood pressure","Oxygen saturation","Respiratory rate","Heart rate"], correct:2, rationale:"Respiratory depression is the most dangerous effect of opioids. Always check respiratory rate first. Hold morphine if below 12/min and notify the provider." },
  { id:13, cat:"Pharmacology", diff:"Medium", text:"A nurse is teaching a client starting metformin for type 2 diabetes. Which condition requires the medication to be held?", opts:["Hyperglycemia above 200","Renal insufficiency","Hypertension","Hyperlipidemia"], correct:1, rationale:"Metformin is contraindicated in significant renal insufficiency (eGFR less than 30) due to risk of fatal lactic acidosis from drug accumulation. Always check kidney function before administration." },
  { id:14, cat:"Pharmacology", diff:"Hard", text:"A client taking lithium presents with coarse hand tremors, polyuria, and mild nausea. Lithium level is 1.4 mEq/L. What should the nurse do?", opts:["Administer the next dose as scheduled","Hold the medication and notify the provider","Encourage increased fluid intake only","Reassess in 4 hours"], correct:1, rationale:"A lithium level of 1.4 mEq/L approaches the upper therapeutic limit (0.6-1.2). With early toxicity symptoms present, hold the dose and notify the provider immediately." },
  { id:15, cat:"Pharmacology", diff:"Medium", text:"A nurse is preparing to administer insulin glargine. Which statement is CORRECT?", opts:["It has a peak effect at 2-4 hours","It can be mixed with regular insulin","It is given once daily with no pronounced peak","It must be given with meals"], correct:2, rationale:"Insulin glargine (Lantus) is a long-acting basal insulin with no pronounced peak, given once daily. It should NEVER be mixed with other insulins." },
  { id:16, cat:"Pharmacology", diff:"Easy", text:"A client is ordered IV potassium chloride. Which is the SAFEST method of administration?", opts:["IV bolus push","Diluted in IV fluid infused over at least 1 hour","Undiluted via peripheral line","IM injection into the gluteus"], correct:1, rationale:"Potassium chloride must NEVER be given as an IV bolus as it can cause fatal cardiac arrest. It must always be diluted and administered slowly via an infusion pump." },
  { id:17, cat:"Pharmacology", diff:"Hard", text:"A chemotherapy client develops nausea, vomiting, and urine output of 20 mL/hr. The nurse is MOST concerned about which electrolyte imbalance?", opts:["Hypernatremia","Hypokalemia","Hypercalcemia","Hypermagnesemia"], correct:1, rationale:"Prolonged vomiting causes significant potassium loss, leading to hypokalemia. With low urine output, electrolyte replacement must be done cautiously to avoid overcorrection." },
  { id:18, cat:"Pharmacology", diff:"Medium", text:"A nurse is administering enoxaparin (Lovenox) subcutaneously. Which action is CORRECT?", opts:["Aspirate before injecting","Inject into the deltoid muscle","Do not expel the air bubble before injection","Massage the site after injection"], correct:2, rationale:"The air bubble in prefilled enoxaparin syringes ensures full drug delivery and should NOT be expelled. Never aspirate or massage the site, as this increases bruising risk." },
  { id:19, cat:"Pharmacology", diff:"Easy", text:"A client is prescribed levothyroxine (Synthroid). Which instruction should the nurse include?", opts:["Take with food to reduce GI upset","Take with a full glass of milk","Take on an empty stomach 30-60 minutes before breakfast","Take at bedtime for best absorption"], correct:2, rationale:"Levothyroxine is best absorbed on an empty stomach, 30-60 minutes before breakfast. Food, calcium, and iron significantly reduce its absorption." },
  { id:20, cat:"Pharmacology", diff:"Hard", text:"A client is ordered acetaminophen 1,000 mg every 6 hours AND a combination opioid containing 325 mg acetaminophen, 2 tablets every 4 hours. What is the nurse's priority concern?", opts:["Opioid dependence","Acetaminophen toxicity","Drug interaction","Constipation"], correct:1, rationale:"The total daily acetaminophen from both sources exceeds 4,000 mg (the maximum safe dose), placing the client at risk for severe hepatotoxicity. Notify the provider to reassess the regimen." },

  // ── NEUROLOGICAL (6) ──
  { id:21, cat:"Neurological", diff:"Medium", text:"A nurse is assessing a client with increased intracranial pressure (ICP). Which position should the nurse place the client in?", opts:["Supine with legs elevated","Head of bed at 30-45 degrees","Left lateral Sims position","Prone position"], correct:1, rationale:"Elevating the HOB 30-45 degrees promotes venous drainage from the brain, reducing ICP. Flat or Trendelenburg positions increase ICP and should be avoided." },
  { id:22, cat:"Neurological", diff:"Hard", text:"A client with ischemic stroke is being evaluated for tPA. Which finding is a CONTRAINDICATION to tPA?", opts:["Symptom onset 2 hours ago","BP of 150/90 mmHg","Blood glucose of 60 mg/dL","Major surgery 10 days ago"], correct:3, rationale:"Major surgery within 14 days is a contraindication to tPA due to serious bleeding risk. tPA is otherwise given within 3-4.5 hours of ischemic stroke symptom onset in eligible clients." },
  { id:23, cat:"Neurological", diff:"Easy", text:"A nurse is caring for a client after a lumbar puncture. Which position is MOST appropriate immediately after?", opts:["High Fowlers (90 degrees)","Flat supine for 1-4 hours","Semi-Fowlers (30 degrees)","Left lateral with knees flexed"], correct:1, rationale:"Lying flat for 1-4 hours after lumbar puncture reduces the risk of post-dural puncture headache by minimizing CSF leakage through the puncture site." },
  { id:24, cat:"Neurological", diff:"Hard", text:"A client with a C5 spinal cord injury is being monitored. Which complication is the HIGHEST priority to assess for?", opts:["Pressure injuries","Deep vein thrombosis","Respiratory failure","Urinary tract infection"], correct:2, rationale:"C5 injury affects the diaphragm and intercostal muscles, impairing respiratory function. Respiratory failure is the leading cause of death in cervical SCI and is the highest priority assessment." },
  { id:25, cat:"Neurological", diff:"Medium", text:"A client with Parkinson's disease is prescribed levodopa-carbidopa. Which side effect should the nurse monitor for?", opts:["Bradycardia","Orthostatic hypotension","Hyperglycemia","Constipation only"], correct:1, rationale:"Levodopa-carbidopa commonly causes orthostatic hypotension. Instruct clients to change positions slowly, dangle legs before standing, and use handrails to prevent falls." },
  { id:26, cat:"Neurological", diff:"Medium", text:"A nurse is caring for a client post-craniotomy. Which finding requires IMMEDIATE intervention?", opts:["Temperature 37.8 C","Urine output 60 mL/hr","Sudden dilation of one pupil","Mild headache rated 3/10"], correct:2, rationale:"Unilateral pupil dilation (blown pupil) post-craniotomy indicates uncal herniation with CN III compression — a life-threatening neurological emergency requiring immediate action." },

  // ── RESPIRATORY (6) ──
  { id:27, cat:"Respiratory", diff:"Medium", text:"A nurse is caring for a client with a chest tube. Which finding requires IMMEDIATE intervention?", opts:["Tidaling in the water-seal chamber","Gentle bubbling in suction control chamber","Drainage of 200 mL serosanguineous fluid in 8 hours","Continuous vigorous bubbling in the water-seal chamber"], correct:3, rationale:"Continuous vigorous bubbling in the water-seal chamber indicates an air leak. This must be investigated and corrected immediately to prevent pneumothorax recurrence." },
  { id:28, cat:"Respiratory", diff:"Easy", text:"A nurse is caring for a client with COPD in respiratory distress. Which oxygen delivery is MOST appropriate?", opts:["Non-rebreather mask at 15 L/min","Simple face mask at 10 L/min","Venturi mask at 24-28% FiO2","Nasal cannula at 6 L/min"], correct:2, rationale:"In COPD, the hypoxic drive controls breathing. A Venturi mask at controlled low FiO2 (24-28%) provides precise oxygen delivery without suppressing the hypoxic respiratory drive." },
  { id:29, cat:"Respiratory", diff:"Medium", text:"A client is diagnosed with pulmonary embolism. Which finding does the nurse expect on assessment?", opts:["Bradycardia and hypotension","Sudden onset dyspnea, pleuritic chest pain, and tachycardia","Gradual onset of productive cough and fever","Barrel chest and prolonged expiratory wheeze"], correct:1, rationale:"PE presents with sudden dyspnea, pleuritic chest pain, tachycardia, and anxiety. Haemoptysis may also occur. It is a life-threatening emergency requiring immediate intervention." },
  { id:30, cat:"Respiratory", diff:"Hard", text:"A client with asthma does not respond to two albuterol nebulizations. Wheezing is now diminishing and the client appears exhausted. The nurse is MOST concerned about:", opts:["Medication overdose","Silent chest indicating impending respiratory failure","Allergic reaction to albuterol","Anxiety-induced hyperventilation"], correct:1, rationale:"Diminished wheezing in an exhausted asthma client is ominous. A silent chest means airflow is so severely reduced that wheezing disappears — signaling impending respiratory failure." },
  { id:31, cat:"Respiratory", diff:"Easy", text:"A nurse is suctioning a tracheostomy. What is the maximum recommended suction time per pass?", opts:["5 seconds","10 seconds","20 seconds","30 seconds"], correct:1, rationale:"Each suctioning pass should not exceed 10 seconds to prevent hypoxia, mucosal trauma, and cardiac dysrhythmias. Hyperoxygenate the client before and after suctioning." },
  { id:32, cat:"Respiratory", diff:"Medium", text:"A client with tuberculosis (TB) is admitted. Which type of precautions should the nurse implement?", opts:["Contact precautions","Droplet precautions","Airborne precautions","Standard precautions only"], correct:2, rationale:"TB is transmitted via airborne droplet nuclei. Airborne precautions require a negative-pressure room, N95 respirator for staff, and surgical mask for the client when transporting." },

  // ── OB / MATERNITY (6) ──
  { id:33, cat:"OB/Maternity", diff:"Medium", text:"A nurse is caring for a client in active labor who suddenly reports severe abdominal pain. The uterus feels rigid and fetal heart tones are absent. The nurse suspects:", opts:["Placenta previa","Uterine rupture","Abruptio placentae","Umbilical cord prolapse"], correct:2, rationale:"Severe abdominal pain, a board-like rigid uterus, and absent FHT are classic signs of abruptio placentae — a life-threatening emergency requiring immediate intervention." },
  { id:34, cat:"OB/Maternity", diff:"Easy", text:"A client at 36 weeks gestation reports painless, bright red vaginal bleeding. The nurse's FIRST action is:", opts:["Perform a vaginal examination","Place the client in Trendelenburg position","Notify the provider and prepare for ultrasound","Administer oxytocin"], correct:2, rationale:"Painless bright red bleeding in the third trimester suggests placenta previa. A vaginal exam is CONTRAINDICATED as it can trigger fatal hemorrhage. Notify the provider and prepare for ultrasound." },
  { id:35, cat:"OB/Maternity", diff:"Hard", text:"A postpartum client develops BP 160/110 mmHg, severe headache, and visual changes on day 2 after delivery. The nurse anticipates administering:", opts:["Oxytocin IV","Magnesium sulfate IV","Methylergonovine IM","IV furosemide"], correct:1, rationale:"These findings indicate postpartum preeclampsia/eclampsia. Magnesium sulfate is the drug of choice to prevent seizures. Antihypertensives are also given to lower BP below the seizure threshold." },
  { id:36, cat:"OB/Maternity", diff:"Medium", text:"A client is receiving magnesium sulfate for preeclampsia. Which finding requires the nurse to STOP the infusion?", opts:["Urine output 40 mL/hr","Respiratory rate of 10/min","Patellar reflex 2+","BP 148/96 mmHg"], correct:1, rationale:"A respiratory rate below 12/min indicates magnesium toxicity causing respiratory depression. Stop the infusion immediately and have calcium gluconate (the antidote) ready for administration." },
  { id:37, cat:"OB/Maternity", diff:"Easy", text:"A nurse assesses a newborn at 1 minute of life: HR 100, weak cry, some limb flexion, grimace to stimulation, blue extremities. What is the APGAR score?", opts:["5","6","7","8"], correct:1, rationale:"HR 100 = 2, weak cry = 1, some flexion = 1, grimace = 1, acrocyanosis = 1. Total APGAR = 6. Scores 4-6 require close monitoring and stimulation." },
  { id:38, cat:"OB/Maternity", diff:"Medium", text:"A breastfeeding client asks about contraception. Which method is CONTRAINDICATED during breastfeeding?", opts:["Progestin-only pill (mini-pill)","Combined oral contraceptive pill","Copper IUD","Progestin-only implant"], correct:1, rationale:"Combined oral contraceptives containing estrogen suppress milk production and are contraindicated in the first 6 weeks postpartum for breastfeeding mothers. Progestin-only methods are safe." },

  // ── PEDIATRICS (6) ──
  { id:39, cat:"Pediatrics", diff:"Easy", text:"A nurse is assessing a 2-year-old child. Which finding should be reported to the provider immediately?", opts:["Vocabulary of about 50 words","Ability to run and climb stairs","Presence of a bulging fontanelle","Parallel play with other children"], correct:2, rationale:"The anterior fontanelle normally closes between 12-18 months. A bulging fontanelle at age 2 is abnormal and may indicate increased intracranial pressure — requires immediate reporting." },
  { id:40, cat:"Pediatrics", diff:"Medium", text:"A child weighing 20 kg is ordered amoxicillin 40 mg/kg/day in two divided doses. How many mg per dose?", opts:["200 mg","400 mg","600 mg","800 mg"], correct:1, rationale:"40 mg/kg/day x 20 kg = 800 mg/day total. Divided into 2 doses = 400 mg per dose. Always double-check pediatric weight-based calculations before administration." },
  { id:41, cat:"Pediatrics", diff:"Hard", text:"A 4-year-old is admitted with epiglottitis. Which nursing action is the HIGHEST priority?", opts:["Obtain a throat culture immediately","Prepare for intubation and keep airway equipment at bedside","Place the child flat to assess breathing","Administer oral antibiotics as ordered"], correct:1, rationale:"Epiglottitis can cause complete airway obstruction rapidly. Never manipulate the airway or force the child to lie down. Have intubation equipment ready at all times." },
  { id:42, cat:"Pediatrics", diff:"Medium", text:"A nurse is teaching parents of a child with sickle cell disease about triggers for vaso-occlusive crisis. Which trigger should be emphasized?", opts:["High-protein diet","Dehydration and cold temperatures","Moderate physical activity","High altitude travel only"], correct:1, rationale:"Dehydration increases blood viscosity, causing sickling. Cold temperatures cause vasoconstriction. Both are major triggers for vaso-occlusive (pain) crises and must be avoided." },
  { id:43, cat:"Pediatrics", diff:"Easy", text:"A child with croup. Which assessment finding indicates WORSENING respiratory distress requiring immediate action?", opts:["Barky cough","Inspiratory stridor at rest","Low-grade fever","Hoarse voice"], correct:1, rationale:"Inspiratory stridor at REST (not just with crying) indicates significant upper airway obstruction and impending respiratory failure — requires immediate intervention." },
  { id:44, cat:"Pediatrics", diff:"Medium", text:"A 6-month-old is diagnosed with RSV bronchiolitis. Which intervention is the PRIORITY?", opts:["Administer antipyretics for fever","Ensure adequate oxygenation and hydration","Administer prophylactic antibiotics","Place in contact and droplet isolation only"], correct:1, rationale:"RSV bronchiolitis is viral — antibiotics are ineffective. Management is supportive: maintain O2 saturation greater than 94%, ensure adequate hydration, and monitor for respiratory fatigue." },

  // ── PSYCH / MENTAL HEALTH (6) ──
  { id:45, cat:"Psych/Mental Health", diff:"Medium", text:"A client with schizophrenia says 'The TV is sending me special messages.' The nurse recognizes this as:", opts:["Auditory hallucination","Idea of reference","Thought broadcasting","Persecutory delusion"], correct:1, rationale:"An idea of reference is a false belief that external events (like TV) have personal special meaning directed at the individual. It is a common symptom of schizophrenia." },
  { id:46, cat:"Psych/Mental Health", diff:"Easy", text:"A client in a manic episode refuses to sleep, is spending excessively, and speaking rapidly. Which medication does the nurse anticipate?", opts:["Sertraline (Zoloft)","Lithium carbonate","Lorazepam (Ativan)","Haloperidol (Haldol) only"], correct:1, rationale:"Lithium is the mood stabilizer of choice for bipolar disorder and acute mania. It requires regular serum level monitoring (therapeutic: 0.6-1.2 mEq/L) due to its narrow therapeutic window." },
  { id:47, cat:"Psych/Mental Health", diff:"Hard", text:"A client taking clozapine (Clozaril) reports a sore throat and fever. The nurse's priority action is:", opts:["Reassure the client it is a common cold","Obtain a WBC count immediately and notify the provider","Administer acetaminophen for fever","Schedule a follow-up next week"], correct:1, rationale:"Clozapine can cause agranulocytosis — a life-threatening drop in white blood cells. Sore throat and fever are warning signs requiring an immediate WBC count and provider notification." },
  { id:48, cat:"Psych/Mental Health", diff:"Medium", text:"A client says 'I feel like no one cares about me.' The BEST therapeutic response is:", opts:["I am sure that is not true, your family loves you","Do not worry, things will get better soon","That sounds really painful. Tell me more about what you are feeling.","Have you spoken to your doctor about these feelings?"], correct:2, rationale:"Reflecting feelings and using open-ended prompts demonstrates empathy and encourages the client to explore their emotions. Dismissing or minimizing feelings blocks therapeutic communication." },
  { id:49, cat:"Psych/Mental Health", diff:"Easy", text:"A client with anorexia nervosa is monitored after refeeding begins. Which lab value is the nurse MOST concerned about?", opts:["Elevated ALT","Low phosphorus (hypophosphatemia)","Elevated BUN","High serum albumin"], correct:1, rationale:"Refeeding syndrome causes a sudden drop in phosphorus as carbohydrates stimulate cellular uptake. Severe hypophosphatemia can cause cardiac arrhythmias, respiratory failure, and death." },
  { id:50, cat:"Psych/Mental Health", diff:"Medium", text:"A client is admitted after a suicide attempt. Which nursing action is the HIGHEST priority?", opts:["Establish a therapeutic relationship","Document the events leading to the attempt","Ensure a safe environment by removing harmful objects","Notify the client's family immediately"], correct:2, rationale:"Safety is the absolute priority. Removing all potentially harmful objects from the environment (sharps, cords, medications) is the first and most critical nursing action." },

  // ── LEADERSHIP / MANAGEMENT (5) ──
  { id:51, cat:"Leadership", diff:"Medium", text:"A nurse is delegating tasks to a nursing assistant (NAP). Which task is APPROPRIATE to delegate?", opts:["Assessing a client's wound","Teaching a client about insulin","Measuring and recording urinary output","Developing a plan of care"], correct:2, rationale:"Measuring and recording urinary output is within the NAP's scope of practice. Assessment, teaching, and care planning require nursing judgment and CANNOT be delegated to unlicensed personnel." },
  { id:52, cat:"Leadership", diff:"Easy", text:"A nurse is caring for four clients. Which client should the nurse assess FIRST?", opts:["A client post-appendectomy requesting pain medication","A client with COPD whose O2 sat dropped from 94% to 88%","A client awaiting discharge instructions","A client who needs a scheduled medication in 30 minutes"], correct:1, rationale:"Using ABCs, the client with a dropping oxygen saturation presents the most immediate physiological threat and must be assessed first." },
  { id:53, cat:"Leadership", diff:"Hard", text:"A nurse observes a colleague documenting a medication as given before actually administering it. The nurse should FIRST:", opts:["Report to the nursing board immediately","Confront the colleague publicly","Speak privately with the colleague about the concern","Ignore it as it may have been an honest error"], correct:2, rationale:"The first step is to address the issue directly and privately with the colleague. If behavior continues or poses a safety risk, escalate to the charge nurse or manager per facility policy." },
  { id:54, cat:"Leadership", diff:"Medium", text:"A charge nurse finds one nurse will have 8 clients when the standard is 5. What is the charge nurse's priority action?", opts:["Accept the assignment and do the best possible","Document the situation and notify the nursing supervisor","Ask the nurses to work faster","Cancel all non-urgent procedures"], correct:1, rationale:"The charge nurse must document the unsafe staffing situation and escalate to the nursing supervisor. This protects patients and nurses legally and initiates the chain of command." },
  { id:55, cat:"Leadership", diff:"Easy", text:"A nurse is preparing to administer a blood transfusion. The blood product should be verified with:", opts:["The charge nurse alone","Another registered nurse at the bedside","The client's family member","The nursing assistant assigned to the client"], correct:1, rationale:"Blood transfusion verification requires TWO licensed RNs to independently verify the blood product, client ID, blood type, and expiration at the bedside to prevent transfusion errors." },

  // ── ENDOCRINE (5) ──
  { id:56, cat:"Endocrine", diff:"Medium", text:"A conscious client with type 1 diabetes is confused, diaphoretic, and pale. Blood glucose is 48 mg/dL. What is the nurse's FIRST action?", opts:["Administer IV dextrose 50%","Give 15-20g of fast-acting carbohydrate orally","Administer glucagon IM","Call the provider immediately"], correct:1, rationale:"The Rule of 15: give 15-20g of fast-acting carbohydrates (juice, glucose tablets) for a conscious hypoglycemic client. Recheck glucose in 15 minutes. IV dextrose and glucagon are for unconscious clients." },
  { id:57, cat:"Endocrine", diff:"Easy", text:"A client with Addison's disease is being discharged. Which statement indicates UNDERSTANDING of sick day rules?", opts:["I will stop my steroids if I develop a fever","I will double my corticosteroid dose during illness","I will skip my dose if I feel nauseous","I will take my steroid only when I feel weak"], correct:1, rationale:"During illness or stress, clients with Addison's disease need increased (stress dosing) corticosteroids. Never stopping steroids abruptly is critical — it can cause a life-threatening Addisonian crisis." },
  { id:58, cat:"Endocrine", diff:"Hard", text:"A client with DKA is receiving IV insulin. The potassium is 3.2 mEq/L. What is the priority action?", opts:["Continue the insulin infusion as ordered","Hold the insulin and notify the provider","Increase IV fluids","Administer sodium bicarbonate"], correct:1, rationale:"Insulin drives potassium into cells and can cause life-threatening hypokalemia. With a potassium of 3.2 mEq/L, hold insulin and replace potassium before continuing the insulin infusion." },
  { id:59, cat:"Endocrine", diff:"Medium", text:"A client with hypothyroidism is prescribed levothyroxine. Which symptom indicates the dose may be TOO HIGH?", opts:["Weight gain and fatigue","Bradycardia and constipation","Palpitations, heat intolerance, and anxiety","Dry skin and hair loss"], correct:2, rationale:"Palpitations, heat intolerance, anxiety, and weight loss indicate hyperthyroid symptoms from excessive levothyroxine. The dose should be reassessed and reduced by the provider." },
  { id:60, cat:"Endocrine", diff:"Easy", text:"A client with type 2 diabetes asks the best time to check blood glucose to assess the effectiveness of their evening meal. The nurse recommends:", opts:["Fasting in the morning","2 hours after the evening meal","Immediately before the evening meal","At bedtime only"], correct:1, rationale:"Postprandial glucose checked 2 hours after a meal reflects how well the body managed that meal's glucose load. It is the most direct way to assess mealtime medication effectiveness." },
];
const PLANS = [
  { name:"Basic", naira:"₦5,000", usd:"$12", mo:"/month", features:["Daily NCLEX Questions (10/day)","Basic Progress Tracking","WhatsApp Group Access","Email Support"], hot:false },
  { name:"Mastery", naira:"₦9,000", usd:"$20", mo:"/month", features:["Everything in Basic","Full Question Bank (500+)","Detailed Rationales","Live Weekly Classes","Personal Progress Report","Priority Support"], hot:true },
  { name:"International", naira:null, usd:"$30", mo:"/month", features:["Everything in Mastery","IELTS Preparation","US Visa Guidance","1-on-1 Mentorship","Sponsorship Referral"], hot:false },
];

const TESTIMONIALS = [
  { name:"Chidinma O.", role:"Now RN — Houston, TX 🇺🇸", text:"High Impact NCLEX Academy changed my life. I passed on my first attempt after just 3 months of daily practice!", avatar:"CO" },
  { name:"Emeka A.", role:"Now RN — New York, NY 🇺🇸", text:"The daily questions and rationales are exactly what I needed. The portal kept me accountable every single day.", avatar:"EA" },
  { name:"Blessing N.", role:"Now RN — Maryland, MD 🇺🇸", text:"From Enugu to America! This academy made the impossible possible. Best investment I ever made.", avatar:"BN" },
];

const CATS = ["Cardiovascular","Pharmacology","Neurological","Respiratory","Pediatrics","OB/Maternity","Psych/Mental Health","Leadership","Endocrine","Musculoskeletal"];

const mockScores = [
  {day:"Mon",pct:62},{day:"Tue",pct:75},{day:"Wed",pct:70},{day:"Thu",pct:80},{day:"Fri",pct:85},{day:"Sat",pct:90},{day:"Sun",pct:88}
];

export default function App() {
  const [page, setPage] = useState("home");
  const [user, setUser] = useState(null);
  const [form, setForm] = useState({ name:"", email:"", password:"" });
  const [isReg, setIsReg] = useState(false);
  const [ts, setTs] = useState({ active:false, qs:[], cur:0, ans:[], done:false, score:0 });
  const [sel, setSel] = useState(null);
  const [showR, setShowR] = useState(false);
  const [count, setCount] = useState({ students:0, rate:0, questions:0 });
  const [adminQs, setAdminQs] = useState(Q);
  const [newQ, setNewQ] = useState({ text:"", cat:"Cardiovascular", diff:"Medium", opts:["","","",""], correct:0, rationale:"" });
  const [editQ, setEditQ] = useState(null);
  const [adminView, setAdminView] = useState("list");
  const [filterCat, setFilterCat] = useState("All");
  const [searchQ, setSearchQ] = useState("");
  const [aiCat, setAiCat] = useState("Pharmacology");
  const [aiDiff, setAiDiff] = useState("Mixed");
  const [aiCount, setAiCount] = useState(10);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiGenerated, setAiGenerated] = useState([]);
  const [aiError, setAiError] = useState("");
  const ADMIN_EMAIL = "admin@highimpactnclex.com";
  const heroRef = useRef(null);

  // Animated counters
  useEffect(() => {
    if (page !== "home") return;
    const targets = { students:2400, rate:987, questions:500 };
    const duration = 2000;
    const steps = 60;
    const interval = duration / steps;
    let step = 0;
    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      const ease = 1 - Math.pow(1 - progress, 3);
      setCount({
        students: Math.round(targets.students * ease),
        rate: Math.round(targets.rate * ease),
        questions: Math.round(targets.questions * ease),
      });
      if (step >= steps) clearInterval(timer);
    }, interval);
    return () => clearInterval(timer);
  }, [page]);

  const startTest = () => {
    const shuffled = [...Q].sort(() => Math.random() - 0.5).slice(0, 5);
    setTs({ active:true, qs:shuffled, cur:0, ans:[], done:false, score:0 });
    setSel(null); setShowR(false); setPage("test");
  };

  const answer = (i) => { if (sel !== null) return; setSel(i); setShowR(true); };

  const next = () => {
    const ans = [...ts.ans, sel];
    if (ts.cur + 1 >= ts.qs.length) {
      const score = ans.filter((a,i) => a === ts.qs[i].correct).length;
      setTs({ ...ts, ans, done:true, score });
    } else {
      setTs({ ...ts, ans, cur: ts.cur + 1 });
      setSel(null); setShowR(false);
    }
  };

  const login = () => {
    const isAdmin = form.email === "admin@highimpactnclex.com";
    setUser({ name: form.name || (isAdmin ? "Admin" : "Nurse Ada"), email: form.email, plan:"Mastery", streak:7, tests:34, avg:78, isAdmin });
    setPage(isAdmin ? "admin" : "dashboard");
  };

  const generateWithAI = async () => {
    setAiLoading(true); setAiError(""); setAiGenerated([]);
    try {
      const diffText = aiDiff === "Mixed" ? "a mix of Easy, Medium, and Hard" : aiDiff;
      const prompt = `Generate ${aiCount} NCLEX-RN style multiple choice questions for the category: ${aiCat}. Difficulty: ${diffText}.

Each question must follow this EXACT JSON format — return ONLY a JSON array, no markdown, no explanation:
[
  {
    "text": "A nurse is caring for...",
    "opts": ["Option A", "Option B", "Option C", "Option D"],
    "correct": 0,
    "diff": "Medium",
    "rationale": "Explanation of why the correct answer is correct..."
  }
]

Rules:
- Use realistic clinical NCLEX-RN scenarios
- All 4 options must be plausible
- correct is the INDEX (0,1,2,3) of the correct answer
- Rationale must explain clearly why the correct answer is right
- Vary difficulty levels if Mixed was requested
- Return ONLY the JSON array`;

      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body: JSON.stringify({
          model:"claude-sonnet-4-20250514",
          max_tokens:4000,
          messages:[{role:"user", content: prompt}]
        })
      });
      const data = await res.json();
      const raw = data.content.map(b => b.text || "").join("");
      const clean = raw.replace(/```json|```/g,"").trim();
      const parsed = JSON.parse(clean);
      const withMeta = parsed.map((q,i) => ({
        ...q, id: Date.now()+i, cat: aiCat,
        diff: q.diff || aiDiff === "Mixed" ? (i%3===0?"Easy":i%3===1?"Medium":"Hard") : aiDiff
      }));
      setAiGenerated(withMeta);
    } catch(e) {
      setAiError("Generation failed. Please try again.");
    }
    setAiLoading(false);
  };

  const pct = ts.qs.length ? Math.round((ts.score / ts.qs.length) * 100) : 0;
  const filteredQs = adminQs.filter(q => (filterCat === "All" || q.cat === filterCat) && (q.text.toLowerCase().includes(searchQ.toLowerCase())));

  return (
    <div style={{ fontFamily:"'DM Sans', sans-serif", background:"#FAFBFF", minHeight:"100vh", color:"#0D1B2A", overflowX:"hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800;900&family=DM+Sans:wght@300;400;500;600;700&display=swap');
        *{box-sizing:border-box;margin:0;padding:0;}
        ::-webkit-scrollbar{width:5px;}::-webkit-scrollbar-thumb{background:#00C896;border-radius:4px;}
        .btn-main{background:linear-gradient(135deg,#00C896 0%,#00A87A 100%);color:#fff;border:none;cursor:pointer;font-family:'DM Sans',sans-serif;font-weight:700;transition:all 0.25s;letter-spacing:0.02em;}
        .btn-main:hover{transform:translateY(-3px);box-shadow:0 12px 32px rgba(0,200,150,0.45);}
        .btn-gold{background:linear-gradient(135deg,#FFB800 0%,#FF8C00 100%);color:#fff;border:none;cursor:pointer;font-family:'DM Sans',sans-serif;font-weight:700;transition:all 0.25s;}
        .btn-gold:hover{transform:translateY(-3px);box-shadow:0 12px 32px rgba(255,184,0,0.4);}
        .btn-ghost{background:transparent;border:2.5px solid #00C896;color:#00C896;cursor:pointer;font-family:'DM Sans',sans-serif;font-weight:700;transition:all 0.25s;}
        .btn-ghost:hover{background:#00C896;color:#fff;}
        .btn-dark{background:#0D1B2A;color:#fff;border:none;cursor:pointer;font-family:'DM Sans',sans-serif;font-weight:700;transition:all 0.25s;}
        .btn-dark:hover{transform:translateY(-2px);box-shadow:0 8px 24px rgba(13,27,42,0.3);}
        .card{background:#fff;border-radius:20px;box-shadow:0 4px 24px rgba(0,0,0,0.07);}
        .card-hover{transition:all 0.25s;cursor:pointer;}
        .card-hover:hover{transform:translateY(-4px);box-shadow:0 16px 48px rgba(0,0,0,0.12);}
        .nav-item{cursor:pointer;font-weight:600;font-size:15px;transition:color 0.2s;color:#5A6A7A;}
        .nav-item:hover,.nav-item.active{color:#00C896;}
        .badge{background:linear-gradient(135deg,#00C896,#00A87A);color:#fff;border-radius:100px;font-size:12px;font-weight:700;letter-spacing:0.08em;display:inline-flex;align-items:center;padding:5px 14px;}
        .badge-gold{background:linear-gradient(135deg,#FFB800,#FF8C00);}
        .badge-red{background:linear-gradient(135deg,#FF4757,#FF2D3B);}
        .tag{background:#E8FBF5;color:#00A87A;border-radius:100px;font-size:12px;font-weight:700;padding:4px 12px;display:inline-block;}
        input,select,textarea{background:#F5F7FA;border:2px solid #E8ECF0;color:#0D1B2A;font-family:'DM Sans',sans-serif;outline:none;transition:border-color 0.2s;}
        input:focus,select:focus,textarea:focus{border-color:#00C896;background:#fff;}
        .hero-blob{position:absolute;border-radius:50%;filter:blur(80px);pointer-events:none;opacity:0.6;}
        .float{animation:float 6s ease-in-out infinite;}
        .float2{animation:float 8s ease-in-out infinite reverse;}
        @keyframes float{0%,100%{transform:translateY(0px);}50%{transform:translateY(-20px);}}
        .fade-in{animation:fadeIn 0.5s ease;}
        @keyframes fadeIn{from{opacity:0;transform:translateY(16px);}to{opacity:1;transform:translateY(0);}}
        .slide-in{animation:slideIn 0.4s ease;}
        @keyframes slideIn{from{opacity:0;transform:translateX(-16px);}to{opacity:1;transform:translateX(0);}}
        .shine{position:relative;overflow:hidden;}
        .shine::after{content:'';position:absolute;top:-50%;left:-60%;width:40%;height:200%;background:linear-gradient(90deg,transparent,rgba(255,255,255,0.3),transparent);transform:skewX(-20deg);animation:shine 3s infinite;}
        @keyframes shine{0%{left:-60%}100%{left:130%}}
        .pulse-dot{width:10px;height:10px;border-radius:50%;background:#00C896;animation:pulseDot 1.5s infinite;}
        @keyframes pulseDot{0%,100%{transform:scale(1);opacity:1;}50%{transform:scale(1.4);opacity:0.6;}}
        .opt-btn{width:100%;padding:16px 20px;border-radius:14px;background:#F5F7FA;border:2.5px solid #E8ECF0;cursor:pointer;text-align:left;font-family:'DM Sans',sans-serif;font-size:15px;transition:all 0.2s;display:flex;align-items:center;gap:14px;}
        .opt-btn:hover{border-color:#00C896;background:#E8FBF5;}
        .opt-correct{background:#E8FBF5 !important;border-color:#00C896 !important;color:#00A87A !important;}
        .opt-wrong{background:#FFF0F1 !important;border-color:#FF4757 !important;color:#FF4757 !important;}
        .progress-ring{transition:stroke-dashoffset 1s ease;}
        .stat-num{font-family:'Playfair Display', serif;font-weight:900;}
      `}</style>

      {/* ─── NAVBAR ─── */}
      <nav style={{ position:"sticky",top:0,zIndex:200,background:"rgba(250,251,255,0.92)",backdropFilter:"blur(16px)",borderBottom:"1px solid rgba(0,200,150,0.12)",padding:"0 5vw",height:68,display:"flex",alignItems:"center",justifyContent:"space-between" }}>
        <div onClick={()=>setPage("home")} style={{ cursor:"pointer",display:"flex",alignItems:"center",gap:10 }}>
          <div style={{ width:40,height:40,background:"linear-gradient(135deg,#00C896,#FFB800)",borderRadius:12,display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'Playfair Display', serif",fontWeight:900,fontSize:15,color:"#fff",letterSpacing:-1 }}>HI</div>
          <div>
            <div style={{ fontFamily:"'Playfair Display', serif",fontWeight:900,fontSize:15,color:"#0D1B2A",lineHeight:1.1 }}>HIGH IMPACT</div>
            <div style={{ fontSize:10,color:"#00C896",fontWeight:700,letterSpacing:"0.18em" }}>NCLEX ACADEMY</div>
          </div>
        </div>
        <div style={{ display:"flex",gap:28,alignItems:"center" }}>
          {[["home","Home"],["about","About"],["pricing","Pricing"]].map(([p,l])=>(
            <span key={p} className={`nav-item${page===p?" active":""}`} onClick={()=>setPage(p)}>{l}</span>
          ))}
          {user ? (
            <div style={{ display:"flex",gap:10,alignItems:"center" }}>
              <button className="btn-ghost" onClick={()=>setPage("dashboard")} style={{ padding:"9px 22px",borderRadius:10,fontSize:14 }}>Portal</button>
              {user.isAdmin && <button className="btn-main" onClick={()=>setPage("admin")} style={{ padding:"9px 22px",borderRadius:10,fontSize:14 }}>Admin ⚙️</button>}
            </div>
          ):(
            <button className="btn-main shine" onClick={()=>setPage("login")} style={{ padding:"10px 28px",borderRadius:12,fontSize:14 }}>Student Login →</button>
          )}
        </div>
      </nav>

      {/* ─── HOME ─── */}
      {page==="home" && (
        <div className="fade-in">

          {/* HERO */}
          <section style={{ position:"relative",minHeight:"92vh",display:"flex",flexDirection:"column",justifyContent:"center",padding:"60px 8vw",overflow:"hidden" }}>
            {/* Background blobs */}
            <div className="hero-blob" style={{ width:700,height:700,background:"radial-gradient(circle,#00C896 0%,transparent 70%)",top:-200,right:-200,opacity:0.12 }} />
            <div className="hero-blob" style={{ width:500,height:500,background:"radial-gradient(circle,#FFB800 0%,transparent 70%)",bottom:-150,left:-100,opacity:0.1 }} />
            {/* Floating shapes */}
            <div className="float" style={{ position:"absolute",top:"15%",right:"8%",width:80,height:80,background:"linear-gradient(135deg,#00C896,#00A87A)",borderRadius:24,opacity:0.15,transform:"rotate(15deg)" }} />
            <div className="float2" style={{ position:"absolute",top:"60%",right:"15%",width:50,height:50,background:"linear-gradient(135deg,#FFB800,#FF8C00)",borderRadius:14,opacity:0.2,transform:"rotate(-10deg)" }} />
            <div className="float" style={{ position:"absolute",top:"30%",right:"25%",width:30,height:30,background:"#00C896",borderRadius:"50%",opacity:0.2 }} />

            <div style={{ display:"flex",alignItems:"center",gap:10,marginBottom:28 }}>
              <div className="pulse-dot" />
              <span style={{ fontSize:14,fontWeight:700,color:"#00A87A",letterSpacing:"0.08em" }}>🇳🇬 NIGERIA'S #1 NCLEX PREP PORTAL</span>
            </div>

            <h1 style={{ fontFamily:"'Playfair Display', serif",fontWeight:900,fontSize:"clamp(44px,7vw,88px)",lineHeight:1.05,maxWidth:800,marginBottom:24,color:"#0D1B2A" }}>
              Pass Your NCLEX.<br/>
              <span style={{ color:"#00C896" }}>Make Your Impact.</span>
            </h1>

            <p style={{ fontSize:18,color:"#5A6A7A",maxWidth:540,lineHeight:1.8,marginBottom:44,fontWeight:400 }}>
              Daily structured NCLEX questions, expert rationales, and a proven system that has helped <strong style={{ color:"#0D1B2A" }}>hundreds of Nigerian nurses</strong> become US Registered Nurses.
            </p>

            <div style={{ display:"flex",gap:16,flexWrap:"wrap",marginBottom:64 }}>
              <button className="btn-main shine" onClick={()=>setPage("login")} style={{ padding:"18px 40px",borderRadius:14,fontSize:17 }}>Start Free Today →</button>
              <button className="btn-ghost" onClick={()=>setPage("pricing")} style={{ padding:"18px 40px",borderRadius:14,fontSize:17 }}>View Pricing</button>
            </div>

            {/* Stats */}
            <div style={{ display:"flex",gap:0,flexWrap:"wrap" }}>
              {[
                { val:`${count.students.toLocaleString()}+`, label:"Active Students", color:"#00C896" },
                { val:`${(count.rate/10).toFixed(1)}%`, label:"First-Time Pass Rate", color:"#FFB800" },
                { val:`${count.questions}+`, label:"Daily Questions", color:"#6C63FF" },
              ].map((s,i)=>(
                <div key={i} style={{ padding:"20px 36px",borderRight:i<2?"2px solid #E8ECF0":"none",minWidth:160 }}>
                  <div className="stat-num" style={{ fontSize:40,color:s.color,lineHeight:1 }}>{s.val}</div>
                  <div style={{ fontSize:13,color:"#8A97A8",marginTop:6,fontWeight:500 }}>{s.label}</div>
                </div>
              ))}
            </div>
          </section>

          {/* SOCIAL PROOF STRIP */}
          <div style={{ background:"linear-gradient(135deg,#00C896,#00A87A)",padding:"20px 8vw",display:"flex",alignItems:"center",justifyContent:"center",gap:40,flexWrap:"wrap" }}>
            {["🏆 98.7% First-Time Pass Rate","🎓 40–60 New USRNs Monthly","📝 Daily Practice Questions","🇳🇬 Proudly Nigerian-Founded"].map(t=>(
              <span key={t} style={{ color:"#fff",fontWeight:700,fontSize:15,letterSpacing:"0.02em" }}>{t}</span>
            ))}
          </div>

          {/* HOW IT WORKS */}
          <section style={{ padding:"100px 8vw",background:"#FAFBFF" }}>
            <div style={{ textAlign:"center",marginBottom:60 }}>
              <span className="tag" style={{ marginBottom:16,display:"inline-block" }}>Simple Process</span>
              <h2 style={{ fontFamily:"'Playfair Display', serif",fontWeight:900,fontSize:"clamp(32px,5vw,52px)",color:"#0D1B2A" }}>How It Works</h2>
            </div>
            <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:24 }}>
              {[
                { n:"01",icon:"💳",title:"Choose a Plan",desc:"Pick a subscription that fits your budget — from ₦5,000/month." },
                { n:"02",icon:"🔑",title:"Get Portal Access",desc:"Receive your login key and access your personal student dashboard." },
                { n:"03",icon:"📝",title:"Daily NCLEX Tests",desc:"Answer curated questions every day with detailed explanations." },
                { n:"04",icon:"📈",title:"Track & Pass",desc:"Watch your scores rise week by week. Then pass NCLEX with confidence." },
              ].map(s=>(
                <div key={s.n} className="card card-hover" style={{ padding:32,position:"relative",overflow:"hidden" }}>
                  <div style={{ position:"absolute",top:-10,right:-10,fontFamily:"'Playfair Display', serif",fontWeight:900,fontSize:72,color:"rgba(0,200,150,0.07)",lineHeight:1 }}>{s.n}</div>
                  <div style={{ fontSize:40,marginBottom:16 }}>{s.icon}</div>
                  <h3 style={{ fontFamily:"'Playfair Display', serif",fontWeight:800,fontSize:20,marginBottom:10 }}>{s.title}</h3>
                  <p style={{ color:"#6A7A8A",fontSize:14,lineHeight:1.7 }}>{s.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* CATEGORIES */}
          <section style={{ padding:"80px 8vw",background:"linear-gradient(135deg,#0D1B2A 0%,#1A2F47 100%)" }}>
            <div style={{ textAlign:"center",marginBottom:48 }}>
              <h2 style={{ fontFamily:"'Playfair Display', serif",fontWeight:900,fontSize:"clamp(28px,4vw,44px)",color:"#fff",marginBottom:12 }}>All NCLEX Categories. Covered.</h2>
              <p style={{ color:"#8A97A8",fontSize:16 }}>Every area tested on the NCLEX-RN, available daily.</p>
            </div>
            <div style={{ display:"flex",flexWrap:"wrap",gap:12,justifyContent:"center" }}>
              {CATS.map((c,i)=>(
                <div key={c} style={{ background:i%3===0?"rgba(0,200,150,0.15)":i%3===1?"rgba(255,184,0,0.12)":"rgba(108,99,255,0.12)",border:`1px solid ${i%3===0?"rgba(0,200,150,0.3)":i%3===1?"rgba(255,184,0,0.3)":"rgba(108,99,255,0.3)"}`,borderRadius:100,padding:"10px 22px",color:i%3===0?"#00C896":i%3===1?"#FFB800":"#A09CF5",fontSize:14,fontWeight:700 }}>
                  {c}
                </div>
              ))}
            </div>
          </section>

          {/* TESTIMONIALS */}
          <section style={{ padding:"100px 8vw" }}>
            <div style={{ textAlign:"center",marginBottom:56 }}>
              <span className="tag" style={{ marginBottom:16,display:"inline-block" }}>Success Stories</span>
              <h2 style={{ fontFamily:"'Playfair Display', serif",fontWeight:900,fontSize:"clamp(28px,4vw,44px)" }}>Real Nurses. Real Results.</h2>
            </div>
            <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))",gap:24 }}>
              {TESTIMONIALS.map(t=>(
                <div key={t.name} className="card" style={{ padding:32,borderTop:"4px solid #00C896" }}>
                  <div style={{ fontSize:32,color:"#00C896",marginBottom:16,fontFamily:"serif" }}>"</div>
                  <p style={{ color:"#3A4A5A",fontSize:15,lineHeight:1.75,marginBottom:24 }}>{t.text}</p>
                  <div style={{ display:"flex",alignItems:"center",gap:14 }}>
                    <div style={{ width:44,height:44,borderRadius:"50%",background:"linear-gradient(135deg,#00C896,#FFB800)",display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontWeight:800,fontSize:14,flexShrink:0 }}>{t.avatar}</div>
                    <div>
                      <div style={{ fontWeight:700,fontSize:15 }}>{t.name}</div>
                      <div style={{ fontSize:12,color:"#8A9AAA",marginTop:2 }}>{t.role}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* CTA BANNER */}
          <section style={{ margin:"0 8vw 80px",borderRadius:28,background:"linear-gradient(135deg,#00C896 0%,#00A87A 50%,#009060 100%)",padding:"64px 60px",textAlign:"center",position:"relative",overflow:"hidden" }}>
            <div style={{ position:"absolute",top:-60,right:-60,width:300,height:300,background:"rgba(255,255,255,0.08)",borderRadius:"50%" }} />
            <div style={{ position:"absolute",bottom:-80,left:-40,width:250,height:250,background:"rgba(255,255,255,0.06)",borderRadius:"50%" }} />
            <h2 style={{ fontFamily:"'Playfair Display', serif",fontWeight:900,fontSize:"clamp(28px,4vw,48px)",color:"#fff",marginBottom:16,position:"relative" }}>Ready to Become a US Registered Nurse?</h2>
            <p style={{ color:"rgba(255,255,255,0.85)",fontSize:17,marginBottom:36,position:"relative" }}>Join 2,400+ students already transforming their careers with High Impact NCLEX Academy.</p>
            <button className="btn-dark" onClick={()=>setPage("login")} style={{ padding:"18px 48px",borderRadius:14,fontSize:17,position:"relative" }}>Get Started Free →</button>
          </section>

          {/* FOOTER */}
          <footer style={{ background:"#0D1B2A",padding:"48px 8vw",display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:20 }}>
            <div>
              <div style={{ fontFamily:"'Playfair Display', serif",fontWeight:900,fontSize:18,color:"#fff",marginBottom:4 }}>HIGH IMPACT NCLEX ACADEMY</div>
              <div style={{ fontSize:13,color:"#5A6A7A" }}>A division of High Impact Healthcare Solution</div>
            </div>
            <div style={{ fontSize:13,color:"#5A6A7A" }}>© 2025 High Impact Healthcare Solution. All rights reserved.</div>
          </footer>
        </div>
      )}

      {/* ─── ABOUT ─── */}
      {page==="about" && (
        <div className="fade-in" style={{ padding:"80px 8vw",maxWidth:960,margin:"0 auto" }}>
          <span className="tag" style={{ marginBottom:20,display:"inline-block" }}>Our Story</span>
          <h1 style={{ fontFamily:"'Playfair Display', serif",fontWeight:900,fontSize:"clamp(36px,6vw,64px)",marginBottom:24,lineHeight:1.1 }}>Built by Nurses,<br/><span style={{ color:"#00C896" }}>For Nurses.</span></h1>
          <p style={{ color:"#5A6A7A",fontSize:17,lineHeight:1.85,maxWidth:680,marginBottom:48 }}>High Impact NCLEX Academy is a division of High Impact Healthcare Solution — built to bridge the gap between Nigerian-trained nurses and their dreams of practicing in the United States. We understand the journey because we've lived it.</p>
          <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:24,marginBottom:48 }}>
            {[
              { title:"Our Mission 🎯",text:"To empower every Nigerian nurse with the knowledge, tools, and daily practice to pass NCLEX and launch a thriving career in the US." },
              { title:"Our Vision 🌍",text:"To be Africa's most trusted NCLEX preparation platform — one high-impact nurse at a time." },
            ].map(i=>(
              <div key={i.title} className="card" style={{ padding:32,borderTop:"4px solid #00C896" }}>
                <h3 style={{ fontFamily:"'Playfair Display', serif",fontWeight:800,fontSize:20,marginBottom:12 }}>{i.title}</h3>
                <p style={{ color:"#6A7A8A",lineHeight:1.7 }}>{i.text}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ─── PRICING ─── */}
      {page==="pricing" && (
        <div className="fade-in" style={{ padding:"80px 8vw" }}>
          <div style={{ textAlign:"center",marginBottom:60 }}>
            <span className="tag" style={{ marginBottom:16,display:"inline-block" }}>Pricing</span>
            <h1 style={{ fontFamily:"'Playfair Display', serif",fontWeight:900,fontSize:"clamp(32px,5vw,56px)",marginBottom:16 }}>Simple, Honest Pricing</h1>
            <p style={{ color:"#6A7A8A",fontSize:17 }}>No hidden fees. Cancel anytime. Start for free.</p>
          </div>
          <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))",gap:24,maxWidth:1000,margin:"0 auto" }}>
            {PLANS.map(p=>(
              <div key={p.name} className="card" style={{ padding:40,position:"relative",border:p.hot?"3px solid #00C896":"3px solid transparent",transform:p.hot?"scale(1.03)":"scale(1)" }}>
                {p.hot && <div style={{ position:"absolute",top:-16,left:"50%",transform:"translateX(-50%)",background:"linear-gradient(135deg,#00C896,#00A87A)",color:"#fff",padding:"5px 24px",borderRadius:100,fontSize:12,fontWeight:800,whiteSpace:"nowrap",letterSpacing:"0.08em" }}>⭐ MOST POPULAR</div>}
                <div style={{ fontSize:12,fontWeight:800,letterSpacing:"0.15em",color:"#00C896",textTransform:"uppercase",marginBottom:12 }}>{p.name}</div>
                <div style={{ fontFamily:"'Playfair Display', serif",fontWeight:900,fontSize:48,marginBottom:4 }}>
                  {p.naira || p.usd}
                  <span style={{ fontSize:15,fontWeight:400,color:"#8A9AAA",fontFamily:"'DM Sans',sans-serif" }}>{p.mo}</span>
                </div>
                {p.naira && <div style={{ fontSize:14,color:"#8A9AAA",marginBottom:4 }}>or {p.usd}/month (international)</div>}
                <div style={{ height:1,background:"#F0F3F7",margin:"24px 0" }} />
                <div style={{ display:"flex",flexDirection:"column",gap:14,marginBottom:32 }}>
                  {p.features.map(f=>(
                    <div key={f} style={{ display:"flex",gap:12,alignItems:"flex-start" }}>
                      <span style={{ color:"#00C896",fontSize:18,marginTop:-1,flexShrink:0 }}>✓</span>
                      <span style={{ color:"#5A6A7A",fontSize:14 }}>{f}</span>
                    </div>
                  ))}
                </div>
                <button className={p.hot?"btn-main":"btn-ghost"} onClick={()=>setPage("login")} style={{ width:"100%",padding:16,borderRadius:12,fontSize:15 }}>Get Started</button>
              </div>
            ))}
          </div>
          <div style={{ textAlign:"center",marginTop:48,padding:28,background:"#E8FBF5",borderRadius:20,maxWidth:600,margin:"48px auto 0" }}>
            <p style={{ fontWeight:700,fontSize:16,color:"#00A87A",marginBottom:4 }}>💳 Payment Options</p>
            <p style={{ color:"#5A6A7A",fontSize:14 }}>Nigerian students: Zenith Bank transfer · International: PayPal · Selar accepted</p>
          </div>
        </div>
      )}

      {/* ─── LOGIN ─── */}
      {page==="login" && (
        <div className="fade-in" style={{ minHeight:"calc(100vh - 68px)",display:"flex",alignItems:"center",justifyContent:"center",padding:24,background:"linear-gradient(135deg,#F0FFF9,#FAFBFF)" }}>
          <div style={{ width:"100%",maxWidth:420 }}>
            <div style={{ textAlign:"center",marginBottom:32 }}>
              <div style={{ width:64,height:64,background:"linear-gradient(135deg,#00C896,#FFB800)",borderRadius:18,display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'Playfair Display', serif",fontWeight:900,fontSize:22,color:"#fff",margin:"0 auto 16px" }}>HI</div>
              <h2 style={{ fontFamily:"'Playfair Display', serif",fontWeight:900,fontSize:30 }}>{isReg?"Join the Academy":"Welcome Back"}</h2>
              <p style={{ color:"#8A9AAA",marginTop:6 }}>High Impact NCLEX Academy</p>
            </div>
            <div className="card" style={{ padding:40 }}>
              {isReg && (
                <div style={{ marginBottom:20 }}>
                  <label style={{ fontSize:13,fontWeight:700,color:"#5A6A7A",display:"block",marginBottom:8 }}>Full Name</label>
                  <input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Nurse Chidinma Ada" style={{ width:"100%",padding:"14px 16px",borderRadius:12,fontSize:15 }} />
                </div>
              )}
              <div style={{ marginBottom:20 }}>
                <label style={{ fontSize:13,fontWeight:700,color:"#5A6A7A",display:"block",marginBottom:8 }}>Email Address</label>
                <input value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="nurse@email.com" type="email" style={{ width:"100%",padding:"14px 16px",borderRadius:12,fontSize:15 }} />
              </div>
              <div style={{ marginBottom:28 }}>
                <label style={{ fontSize:13,fontWeight:700,color:"#5A6A7A",display:"block",marginBottom:8 }}>Password</label>
                <input value={form.password} onChange={e=>setForm({...form,password:e.target.value})} placeholder="••••••••" type="password" style={{ width:"100%",padding:"14px 16px",borderRadius:12,fontSize:15 }} />
              </div>
              <button className="btn-main shine" onClick={login} style={{ width:"100%",padding:16,borderRadius:12,fontSize:16 }}>{isReg?"Create My Account →":"Login to Portal →"}</button>
              <p style={{ textAlign:"center",marginTop:20,fontSize:14,color:"#8A9AAA" }}>
                {isReg?"Already have an account? ":"Don't have an account? "}
                <span style={{ color:"#00C896",cursor:"pointer",fontWeight:700 }} onClick={()=>setIsReg(!isReg)}>{isReg?"Login":"Register Free"}</span>
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ─── DASHBOARD ─── */}
      {page==="dashboard" && user && (
        <div className="fade-in" style={{ padding:"40px 5vw",background:"#F5F7FA",minHeight:"calc(100vh - 68px)" }}>
          {/* Top bar */}
          <div style={{ display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:36,flexWrap:"wrap",gap:16 }}>
            <div>
              <p style={{ color:"#00A87A",fontWeight:700,fontSize:14,marginBottom:6 }}>Good morning 👋</p>
              <h1 style={{ fontFamily:"'Playfair Display', serif",fontWeight:900,fontSize:36,color:"#0D1B2A" }}>{user.name}</h1>
              <div style={{ display:"flex",gap:10,marginTop:10,flexWrap:"wrap" }}>
                <span className="badge">{user.plan} Plan</span>
                <span className="badge badge-gold">🔥 {user.streak}-Day Streak</span>
              </div>
            </div>
            <div style={{ display:"flex",gap:12 }}>
              <button className="btn-main shine" onClick={startTest} style={{ padding:"14px 32px",borderRadius:12,fontSize:15 }}>📝 Take Today's Test</button>
              <button className="btn-ghost" onClick={()=>{setUser(null);setPage("home");}} style={{ padding:"14px 24px",borderRadius:12,fontSize:14 }}>Logout</button>
            </div>
          </div>

          {/* Stat cards */}
          <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))",gap:20,marginBottom:28 }}>
            {[
              { label:"Tests Taken",val:user.tests,icon:"📋",color:"#00C896",bg:"#E8FBF5" },
              { label:"Average Score",val:`${user.avg}%`,icon:"📊",color:"#FFB800",bg:"#FFF8E6" },
              { label:"Best Score",val:"90%",icon:"🏆",color:"#6C63FF",bg:"#F0EEFF" },
              { label:"Streak",val:`${user.streak} days`,icon:"🔥",color:"#FF6B35",bg:"#FFF0EA" },
            ].map(s=>(
              <div key={s.label} className="card" style={{ padding:24,borderLeft:`4px solid ${s.color}` }}>
                <div style={{ width:44,height:44,background:s.bg,borderRadius:12,display:"flex",alignItems:"center",justifyContent:"center",fontSize:22,marginBottom:14 }}>{s.icon}</div>
                <div className="stat-num" style={{ fontSize:30,color:s.color,lineHeight:1 }}>{s.val}</div>
                <div style={{ fontSize:13,color:"#8A9AAA",marginTop:6 }}>{s.label}</div>
              </div>
            ))}
          </div>

          <div style={{ display:"grid",gridTemplateColumns:"1.6fr 1fr",gap:24,marginBottom:24 }}>
            {/* Chart */}
            <div className="card" style={{ padding:32 }}>
              <h3 style={{ fontFamily:"'Playfair Display', serif",fontWeight:800,fontSize:20,marginBottom:4 }}>Weekly Progress</h3>
              <p style={{ color:"#8A9AAA",fontSize:13,marginBottom:28 }}>Your daily test scores this week</p>
              <div style={{ display:"flex",gap:10,alignItems:"flex-end",height:160 }}>
                {mockScores.map((s,i)=>{
                  const h = (s.pct/100)*140;
                  return (
                    <div key={i} style={{ flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:6 }}>
                      <div style={{ fontSize:11,fontWeight:700,color:"#00C896" }}>{s.pct}%</div>
                      <div style={{ width:"100%",height:h,background:`linear-gradient(180deg,#00C896,#00A87A)`,borderRadius:"6px 6px 0 0",minHeight:4,transition:"height 0.8s ease" }} />
                      <div style={{ fontSize:11,color:"#8A9AAA",fontWeight:600 }}>{s.day}</div>
                    </div>
                  );
                })}
              </div>
              <div style={{ marginTop:20,padding:"12px 16px",background:"#F5F7FA",borderRadius:10,display:"flex",justifyContent:"space-between" }}>
                <span style={{ fontSize:13,color:"#8A9AAA" }}>Week Average</span>
                <span style={{ fontWeight:800,color:"#00C896",fontSize:15 }}>78.6%</span>
              </div>
            </div>

            {/* Quick actions */}
            <div style={{ display:"flex",flexDirection:"column",gap:16 }}>
              <div className="card" style={{ padding:24,flex:1,background:"linear-gradient(135deg,#00C896,#00A87A)",color:"#fff" }}>
                <div style={{ fontSize:32,marginBottom:10 }}>🎯</div>
                <div style={{ fontFamily:"'Playfair Display', serif",fontWeight:900,fontSize:22,marginBottom:6 }}>Today's Test</div>
                <div style={{ fontSize:13,opacity:0.85,marginBottom:20 }}>10 fresh NCLEX questions are waiting for you!</div>
                <button onClick={startTest} style={{ background:"#fff",color:"#00A87A",border:"none",padding:"12px 24px",borderRadius:10,fontWeight:800,cursor:"pointer",fontSize:14 }}>Start Now →</button>
              </div>
              <div className="card" style={{ padding:24 }}>
                <div style={{ fontSize:28,marginBottom:8 }}>📚</div>
                <div style={{ fontFamily:"'Playfair Display', serif",fontWeight:800,fontSize:18,marginBottom:4 }}>Question Bank</div>
                <div style={{ fontSize:13,color:"#8A9AAA",marginBottom:14 }}>500+ questions across all categories</div>
                <button className="btn-ghost" onClick={startTest} style={{ padding:"10px 20px",borderRadius:10,fontSize:13,width:"100%" }}>Browse Questions</button>
              </div>
            </div>
          </div>

          {/* Category Performance */}
          <div className="card" style={{ padding:32 }}>
            <h3 style={{ fontFamily:"'Playfair Display', serif",fontWeight:800,fontSize:20,marginBottom:24 }}>Performance by Category</h3>
            <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))",gap:16 }}>
              {[
                {cat:"Pharmacology",pct:82,icon:"💊"},
                {cat:"Cardiovascular",pct:75,icon:"❤️"},
                {cat:"Respiratory",pct:90,icon:"🫁"},
                {cat:"Neurological",pct:68,icon:"🧠"},
                {cat:"Pediatrics",pct:72,icon:"👶"},
                {cat:"OB/Maternity",pct:65,icon:"🤱"},
              ].map(item=>{
                const c = item.pct>=80?"#00C896":item.pct>=70?"#FFB800":"#FF4757";
                return (
                  <div key={item.cat}>
                    <div style={{ display:"flex",justifyContent:"space-between",marginBottom:8 }}>
                      <span style={{ fontWeight:600,fontSize:14 }}>{item.icon} {item.cat}</span>
                      <span style={{ fontWeight:800,fontSize:14,color:c }}>{item.pct}%</span>
                    </div>
                    <div style={{ height:8,background:"#F0F3F7",borderRadius:4,overflow:"hidden" }}>
                      <div style={{ height:"100%",width:`${item.pct}%`,background:`linear-gradient(90deg,${c},${c}CC)`,borderRadius:4 }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ─── TEST PAGE ─── */}
      {page==="test" && ts.active && (
        <div className="fade-in" style={{ padding:"40px 24px",maxWidth:740,margin:"0 auto" }}>
          {!ts.done ? (
            <>
              {/* Progress */}
              <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:28,flexWrap:"wrap",gap:12 }}>
                <div>
                  <span className="badge" style={{ marginBottom:8,display:"inline-block" }}>{ts.qs[ts.cur]?.cat}</span>
                  <p style={{ color:"#8A9AAA",fontSize:14,fontWeight:600 }}>Question {ts.cur+1} of {ts.qs.length}</p>
                </div>
                <div style={{ display:"flex",gap:6 }}>
                  {ts.qs.map((_,i)=>(
                    <div key={i} style={{ height:6,width:i===ts.cur?32:20,borderRadius:3,background:i<ts.cur?"#00C896":i===ts.cur?"#FFB800":"#E8ECF0",transition:"all 0.3s" }} />
                  ))}
                </div>
              </div>

              {/* Question */}
              <div className="card" style={{ padding:36,marginBottom:20,borderLeft:"5px solid #00C896" }}>
                <div style={{ fontSize:12,fontWeight:800,color:"#00C896",letterSpacing:"0.12em",marginBottom:14,textTransform:"uppercase" }}>{ts.qs[ts.cur]?.diff} · {ts.qs[ts.cur]?.cat}</div>
                <p style={{ fontSize:17,lineHeight:1.8,color:"#0D1B2A",fontWeight:500 }}>{ts.qs[ts.cur]?.text}</p>
              </div>

              {/* Options */}
              <div style={{ display:"flex",flexDirection:"column",gap:12,marginBottom:20 }}>
                {ts.qs[ts.cur]?.opts.map((opt,idx)=>{
                  const isC = idx===ts.qs[ts.cur].correct;
                  const isS = idx===sel;
                  let cls = "opt-btn";
                  if(sel!==null){ if(isC) cls+=" opt-correct"; else if(isS) cls+=" opt-wrong"; }
                  return (
                    <button key={idx} className={cls} onClick={()=>answer(idx)} disabled={sel!==null}>
                      <div style={{ width:32,height:32,borderRadius:"50%",background:sel!==null?(isC?"#00C896":isS?"#FF4757":"#E8ECF0"):"#E8ECF0",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:800,fontSize:13,color:sel!==null&&(isC||isS)?"#fff":"#6A7A8A",flexShrink:0,transition:"all 0.2s" }}>
                        {String.fromCharCode(65+idx)}
                      </div>
                      <span style={{ fontSize:15,color:sel!==null?(isC?"#00A87A":isS?"#FF4757":"#5A6A7A"):"#2A3A4A" }}>{opt}</span>
                      {sel!==null && isC && <span style={{ marginLeft:"auto",fontSize:20 }}>✅</span>}
                      {sel!==null && isS && !isC && <span style={{ marginLeft:"auto",fontSize:20 }}>❌</span>}
                    </button>
                  );
                })}
              </div>

              {/* Rationale */}
              {showR && (
                <div className="fade-in card" style={{ padding:24,marginBottom:20,borderLeft:`5px solid ${sel===ts.qs[ts.cur].correct?"#00C896":"#FF4757"}`,background:sel===ts.qs[ts.cur].correct?"#E8FBF5":"#FFF0F1" }}>
                  <p style={{ fontWeight:800,fontSize:15,marginBottom:8,color:sel===ts.qs[ts.cur].correct?"#00A87A":"#FF4757" }}>
                    {sel===ts.qs[ts.cur].correct?"✅ Correct! Well done!":"❌ Not quite — here's why:"}
                  </p>
                  <p style={{ color:"#5A6A7A",fontSize:14,lineHeight:1.75 }}>{ts.qs[ts.cur].rationale}</p>
                </div>
              )}

              {sel!==null && (
                <button className="btn-main" onClick={next} style={{ width:"100%",padding:18,borderRadius:14,fontSize:16 }}>
                  {ts.cur+1<ts.qs.length?"Next Question →":"See My Results →"}
                </button>
              )}
            </>
          ) : (
            // Results
            <div className="fade-in" style={{ textAlign:"center" }}>
              <div style={{ width:120,height:120,borderRadius:"50%",background:pct>=80?"linear-gradient(135deg,#00C896,#00A87A)":pct>=60?"linear-gradient(135deg,#FFB800,#FF8C00)":"linear-gradient(135deg,#FF4757,#FF2D3B)",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 28px",fontSize:48 }}>
                {pct>=80?"🏆":pct>=60?"👍":"📚"}
              </div>
              <h2 style={{ fontFamily:"'Playfair Display', serif",fontWeight:900,fontSize:40,marginBottom:8 }}>Test Complete!</h2>
              <div className="stat-num" style={{ fontSize:88,color:pct>=80?"#00C896":pct>=60?"#FFB800":"#FF4757",lineHeight:1,marginBottom:8 }}>{pct}%</div>
              <p style={{ color:"#6A7A8A",fontSize:17,marginBottom:12 }}>{ts.score} out of {ts.qs.length} correct</p>
              <p style={{ fontSize:16,fontWeight:700,color:pct>=80?"#00A87A":pct>=60?"#FF8C00":"#FF4757",marginBottom:48 }}>
                {pct===100?"🌟 Perfect Score! You're NCLEX ready!":pct>=80?"Excellent work! Keep this momentum!":pct>=60?"Good effort! Review the rationales carefully.":"Keep pushing — review each rationale and try again!"}
              </p>
              <div style={{ display:"flex",gap:16,justifyContent:"center",flexWrap:"wrap" }}>
                <button className="btn-main" onClick={startTest} style={{ padding:"16px 36px",borderRadius:12,fontSize:15 }}>Try Again 🔄</button>
                <button className="btn-ghost" onClick={()=>setPage("dashboard")} style={{ padding:"16px 36px",borderRadius:12,fontSize:15 }}>Back to Dashboard</button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ─── ADMIN PAGE ─── */}
      {page==="admin" && user?.isAdmin && (
        <div className="fade-in" style={{ padding:"40px 5vw",background:"#F5F7FA",minHeight:"calc(100vh - 68px)" }}>
          {/* Header */}
          <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:32,flexWrap:"wrap",gap:16 }}>
            <div>
              <div style={{ display:"flex",alignItems:"center",gap:10,marginBottom:6 }}>
                <span style={{ background:"linear-gradient(135deg,#0D1B2A,#1A2F47)",color:"#00C896",padding:"4px 14px",borderRadius:100,fontSize:12,fontWeight:800 }}>🔒 ADMIN ONLY</span>
              </div>
              <h1 style={{ fontFamily:"'Playfair Display', serif",fontWeight:900,fontSize:34 }}>Question Bank Admin</h1>
              <p style={{ color:"#8A9AAA",marginTop:4 }}>{adminQs.length} questions · {[...new Set(adminQs.map(q=>q.cat))].length} categories</p>
            </div>
            <div style={{ display:"flex",gap:10,flexWrap:"wrap" }}>
              {[["list","📋 All Questions"],["add","➕ Add Manually"],["ai","🤖 AI Generator"]].map(([v,l])=>(
                <button key={v} className={`btn-${adminView===v?"main":"ghost"}`} onClick={()=>setAdminView(v)} style={{ padding:"10px 20px",borderRadius:10,fontSize:13 }}>{l}</button>
              ))}
              <button className="btn-dark" onClick={()=>{setUser(null);setPage("home");}} style={{ padding:"10px 20px",borderRadius:10,fontSize:13 }}>Logout</button>
            </div>
          </div>

          {/* Stats row */}
          <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(140px,1fr))",gap:16,marginBottom:28 }}>
            {CATS.map(c=>{
              const n = adminQs.filter(q=>q.cat===c).length;
              return n>0 ? (
                <div key={c} className="card" style={{ padding:16,textAlign:"center" }}>
                  <div style={{ fontFamily:"'Playfair Display',serif",fontSize:28,fontWeight:900,color:"#00C896" }}>{n}</div>
                  <div style={{ fontSize:11,color:"#8A9AAA",marginTop:4,fontWeight:600 }}>{c}</div>
                </div>
              ) : null;
            })}
          </div>

          {/* ── VIEW ALL ── */}
          {adminView==="list" && (
            <>
              <div style={{ display:"flex",gap:12,marginBottom:24,flexWrap:"wrap" }}>
                <input value={searchQ} onChange={e=>setSearchQ(e.target.value)} placeholder="🔍  Search questions..." style={{ flex:1,minWidth:220,padding:"12px 16px",borderRadius:12,fontSize:14 }} />
                <select value={filterCat} onChange={e=>setFilterCat(e.target.value)} style={{ padding:"12px 16px",borderRadius:12,fontSize:14,minWidth:180 }}>
                  <option>All</option>
                  {CATS.map(c=><option key={c}>{c}</option>)}
                </select>
              </div>
              <div style={{ display:"flex",flexDirection:"column",gap:14 }}>
                {filteredQs.map((q,i)=>(
                  <div key={q.id} className="card" style={{ padding:22,borderLeft:`4px solid ${q.diff==="Easy"?"#00C896":q.diff==="Medium"?"#FFB800":"#FF4757"}` }}>
                    {editQ?.id===q.id ? (
                      <div>
                        <textarea value={editQ.text} onChange={e=>setEditQ({...editQ,text:e.target.value})} rows={3} style={{ width:"100%",padding:"12px",borderRadius:10,fontSize:14,marginBottom:12,resize:"vertical" }} />
                        <div style={{ display:"flex",flexDirection:"column",gap:8,marginBottom:12 }}>
                          {editQ.opts.map((opt,oi)=>(
                            <div key={oi} style={{ display:"flex",gap:8,alignItems:"center" }}>
                              <button onClick={()=>setEditQ({...editQ,correct:oi})} style={{ width:32,height:32,borderRadius:"50%",border:"none",cursor:"pointer",fontWeight:800,fontSize:12,background:editQ.correct===oi?"#00C896":"#E8ECF0",color:editQ.correct===oi?"#fff":"#6A7A8A" }}>{String.fromCharCode(65+oi)}</button>
                              <input value={opt} onChange={e=>{const o=[...editQ.opts];o[oi]=e.target.value;setEditQ({...editQ,opts:o});}} style={{ flex:1,padding:"10px 12px",borderRadius:8,fontSize:13 }} />
                            </div>
                          ))}
                        </div>
                        <textarea value={editQ.rationale} onChange={e=>setEditQ({...editQ,rationale:e.target.value})} rows={3} placeholder="Rationale..." style={{ width:"100%",padding:"12px",borderRadius:10,fontSize:13,marginBottom:12,resize:"vertical" }} />
                        <div style={{ display:"flex",gap:10 }}>
                          <button className="btn-main" onClick={()=>{setAdminQs(adminQs.map(x=>x.id===editQ.id?editQ:x));setEditQ(null);}} style={{ padding:"10px 24px",borderRadius:10,fontSize:13 }}>Save ✅</button>
                          <button className="btn-ghost" onClick={()=>setEditQ(null)} style={{ padding:"10px 20px",borderRadius:10,fontSize:13 }}>Cancel</button>
                        </div>
                      </div>
                    ) : (
                      <div style={{ display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:12,flexWrap:"wrap" }}>
                        <div style={{ flex:1 }}>
                          <div style={{ display:"flex",gap:8,marginBottom:8,flexWrap:"wrap" }}>
                            <span className="tag">{q.cat}</span>
                            <span style={{ fontSize:11,fontWeight:700,padding:"4px 10px",borderRadius:100,background:q.diff==="Easy"?"#E8FBF5":q.diff==="Medium"?"#FFF8E6":"#FFF0F1",color:q.diff==="Easy"?"#00A87A":q.diff==="Medium"?"#FF8C00":"#FF4757" }}>{q.diff}</span>
                            <span style={{ fontSize:11,color:"#8A9AAA",fontWeight:600 }}>Q{i+1}</span>
                          </div>
                          <p style={{ fontSize:14,color:"#2A3A4A",lineHeight:1.6,fontWeight:500,marginBottom:6 }}>{q.text}</p>
                          <p style={{ fontSize:12,color:"#00A87A",fontWeight:600 }}>✓ {q.opts[q.correct]}</p>
                        </div>
                        <div style={{ display:"flex",gap:8,flexShrink:0 }}>
                          <button onClick={()=>setEditQ({...q})} style={{ background:"#E8F4FF",border:"none",color:"#0066CC",cursor:"pointer",padding:"8px 14px",borderRadius:8,fontWeight:700,fontSize:12 }}>✏️ Edit</button>
                          <button onClick={()=>setAdminQs(adminQs.filter(x=>x.id!==q.id))} style={{ background:"#FFF0F1",border:"none",color:"#FF4757",cursor:"pointer",padding:"8px 14px",borderRadius:8,fontWeight:700,fontSize:12 }}>🗑️ Delete</button>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
                {filteredQs.length===0 && <div style={{ textAlign:"center",padding:60,color:"#8A9AAA" }}>No questions found.</div>}
              </div>
            </>
          )}

          {/* ── ADD MANUALLY ── */}
          {adminView==="add" && (
            <div className="card" style={{ padding:40,maxWidth:760 }}>
              <h3 style={{ fontFamily:"'Playfair Display', serif",fontWeight:800,fontSize:22,marginBottom:24 }}>➕ Add New Question</h3>
              <div style={{ marginBottom:20 }}>
                <label style={{ fontSize:13,fontWeight:700,color:"#5A6A7A",display:"block",marginBottom:8 }}>Question Text *</label>
                <textarea value={newQ.text} onChange={e=>setNewQ({...newQ,text:e.target.value})} placeholder="A nurse is caring for a client who..." rows={3} style={{ width:"100%",padding:"14px 16px",borderRadius:12,fontSize:15,resize:"vertical" }} />
              </div>
              <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:16,marginBottom:20 }}>
                <div>
                  <label style={{ fontSize:13,fontWeight:700,color:"#5A6A7A",display:"block",marginBottom:8 }}>Category</label>
                  <select value={newQ.cat} onChange={e=>setNewQ({...newQ,cat:e.target.value})} style={{ width:"100%",padding:"14px 16px",borderRadius:12,fontSize:14 }}>
                    {CATS.map(c=><option key={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label style={{ fontSize:13,fontWeight:700,color:"#5A6A7A",display:"block",marginBottom:8 }}>Difficulty</label>
                  <select value={newQ.diff} onChange={e=>setNewQ({...newQ,diff:e.target.value})} style={{ width:"100%",padding:"14px 16px",borderRadius:12,fontSize:14 }}>
                    {["Easy","Medium","Hard"].map(d=><option key={d}>{d}</option>)}
                  </select>
                </div>
              </div>
              <div style={{ marginBottom:20 }}>
                <label style={{ fontSize:13,fontWeight:700,color:"#5A6A7A",display:"block",marginBottom:12 }}>Answer Options</label>
                <div style={{ display:"flex",flexDirection:"column",gap:10 }}>
                  {newQ.opts.map((opt,i)=>(
                    <div key={i} style={{ display:"flex",gap:10,alignItems:"center" }}>
                      <button onClick={()=>setNewQ({...newQ,correct:i})} style={{ width:36,height:36,borderRadius:"50%",border:"none",cursor:"pointer",fontWeight:800,fontSize:13,flexShrink:0,background:newQ.correct===i?"#00C896":"#E8ECF0",color:newQ.correct===i?"#fff":"#6A7A8A" }}>{String.fromCharCode(65+i)}</button>
                      <input value={opt} onChange={e=>{const o=[...newQ.opts];o[i]=e.target.value;setNewQ({...newQ,opts:o});}} placeholder={`Option ${String.fromCharCode(65+i)}`} style={{ flex:1,padding:"12px 14px",borderRadius:10,fontSize:14 }} />
                    </div>
                  ))}
                </div>
                <p style={{ fontSize:12,color:"#00A87A",marginTop:8 }}>👆 Click a letter to mark the correct answer</p>
              </div>
              <div style={{ marginBottom:28 }}>
                <label style={{ fontSize:13,fontWeight:700,color:"#5A6A7A",display:"block",marginBottom:8 }}>Rationale *</label>
                <textarea value={newQ.rationale} onChange={e=>setNewQ({...newQ,rationale:e.target.value})} placeholder="Explain why the correct answer is correct..." rows={4} style={{ width:"100%",padding:"14px 16px",borderRadius:12,fontSize:14,resize:"vertical" }} />
              </div>
              <div style={{ display:"flex",gap:14 }}>
                <button className="btn-main shine" onClick={()=>{
                  if(!newQ.text||!newQ.rationale||newQ.opts.some(o=>!o)) return alert("Please fill in all fields!");
                  setAdminQs([...adminQs,{...newQ,id:Date.now()}]);
                  setNewQ({text:"",cat:"Cardiovascular",diff:"Medium",opts:["","","",""],correct:0,rationale:""});
                  setAdminView("list");
                }} style={{ padding:"16px 40px",borderRadius:12,fontSize:15 }}>Save Question ✅</button>
                <button className="btn-ghost" onClick={()=>setAdminView("list")} style={{ padding:"16px 28px",borderRadius:12,fontSize:15 }}>Cancel</button>
              </div>
            </div>
          )}

          {/* ── AI GENERATOR ── */}
          {adminView==="ai" && (
            <div style={{ maxWidth:860 }}>
              <div className="card" style={{ padding:36,marginBottom:24,background:"linear-gradient(135deg,#0D1B2A,#1A2F47)",color:"#fff",border:"1px solid rgba(0,200,150,0.3)" }}>
                <div style={{ display:"flex",alignItems:"center",gap:12,marginBottom:8 }}>
                  <span style={{ fontSize:32 }}>🤖</span>
                  <div>
                    <h3 style={{ fontFamily:"'Playfair Display',serif",fontSize:24,fontWeight:900 }}>AI Question Generator</h3>
                    <p style={{ color:"rgba(255,255,255,0.6)",fontSize:14,marginTop:2 }}>Generate real NCLEX-style questions instantly using AI</p>
                  </div>
                </div>
                <div style={{ height:1,background:"rgba(0,200,150,0.2)",margin:"20px 0" }} />
                <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:16,marginBottom:24 }}>
                  <div>
                    <label style={{ fontSize:12,fontWeight:700,color:"rgba(255,255,255,0.6)",display:"block",marginBottom:8,letterSpacing:"0.1em" }}>CATEGORY</label>
                    <select value={aiCat} onChange={e=>setAiCat(e.target.value)} style={{ width:"100%",padding:"12px 14px",borderRadius:10,fontSize:14,background:"rgba(255,255,255,0.1)",border:"1px solid rgba(0,200,150,0.3)",color:"#fff" }}>
                      {CATS.map(c=><option key={c} style={{ background:"#0D1B2A" }}>{c}</option>)}
                    </select>
                  </div>
                  <div>
                    <label style={{ fontSize:12,fontWeight:700,color:"rgba(255,255,255,0.6)",display:"block",marginBottom:8,letterSpacing:"0.1em" }}>DIFFICULTY</label>
                    <select value={aiDiff} onChange={e=>setAiDiff(e.target.value)} style={{ width:"100%",padding:"12px 14px",borderRadius:10,fontSize:14,background:"rgba(255,255,255,0.1)",border:"1px solid rgba(0,200,150,0.3)",color:"#fff" }}>
                      {["Mixed","Easy","Medium","Hard"].map(d=><option key={d} style={{ background:"#0D1B2A" }}>{d}</option>)}
                    </select>
                  </div>
                  <div>
                    <label style={{ fontSize:12,fontWeight:700,color:"rgba(255,255,255,0.6)",display:"block",marginBottom:8,letterSpacing:"0.1em" }}>HOW MANY</label>
                    <select value={aiCount} onChange={e=>setAiCount(Number(e.target.value))} style={{ width:"100%",padding:"12px 14px",borderRadius:10,fontSize:14,background:"rgba(255,255,255,0.1)",border:"1px solid rgba(0,200,150,0.3)",color:"#fff" }}>
                      {[5,10,15,20,30,50].map(n=><option key={n} style={{ background:"#0D1B2A" }}>{n} questions</option>)}
                    </select>
                  </div>
                </div>
                <button className="btn-main shine" onClick={generateWithAI} disabled={aiLoading} style={{ padding:"16px 40px",borderRadius:12,fontSize:16,opacity:aiLoading?0.7:1 }}>
                  {aiLoading ? "⏳ Generating..." : `✨ Generate ${aiCount} ${aiCat} Questions`}
                </button>
                {aiLoading && <p style={{ color:"rgba(0,200,150,0.8)",marginTop:12,fontSize:13 }}>🧠 AI is writing real NCLEX questions for you... this takes about 15-30 seconds.</p>}
                {aiError && <p style={{ color:"#FF4757",marginTop:12,fontSize:13 }}>⚠️ {aiError}</p>}
              </div>

              {aiGenerated.length>0 && (
                <div>
                  <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20,flexWrap:"wrap",gap:12 }}>
                    <h3 style={{ fontFamily:"'Playfair Display',serif",fontWeight:800,fontSize:22 }}>✅ {aiGenerated.length} Questions Generated!</h3>
                    <div style={{ display:"flex",gap:10 }}>
                      <button className="btn-main" onClick={()=>{setAdminQs([...adminQs,...aiGenerated]);setAiGenerated([]);alert(`${aiGenerated.length} questions added to your bank! 🎉`);}} style={{ padding:"12px 28px",borderRadius:10,fontSize:14 }}>
                        ➕ Add All to Bank
                      </button>
                      <button className="btn-ghost" onClick={()=>setAiGenerated([])} style={{ padding:"12px 20px",borderRadius:10,fontSize:14 }}>Clear</button>
                    </div>
                  </div>
                  <div style={{ display:"flex",flexDirection:"column",gap:14 }}>
                    {aiGenerated.map((q,i)=>(
                      <div key={q.id} className="card" style={{ padding:22,borderLeft:`4px solid ${q.diff==="Easy"?"#00C896":q.diff==="Medium"?"#FFB800":"#FF4757"}` }}>
                        <div style={{ display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:12,flexWrap:"wrap" }}>
                          <div style={{ flex:1 }}>
                            <div style={{ display:"flex",gap:8,marginBottom:8 }}>
                              <span className="tag">{q.cat}</span>
                              <span style={{ fontSize:11,fontWeight:700,padding:"4px 10px",borderRadius:100,background:q.diff==="Easy"?"#E8FBF5":q.diff==="Medium"?"#FFF8E6":"#FFF0F1",color:q.diff==="Easy"?"#00A87A":q.diff==="Medium"?"#FF8C00":"#FF4757" }}>{q.diff}</span>
                              <span style={{ fontSize:11,background:"#E8F4FF",color:"#0066CC",padding:"4px 10px",borderRadius:100,fontWeight:700 }}>AI Generated</span>
                            </div>
                            <p style={{ fontSize:14,color:"#2A3A4A",lineHeight:1.6,fontWeight:500,marginBottom:6 }}>{q.text}</p>
                            <p style={{ fontSize:12,color:"#00A87A",fontWeight:600,marginBottom:4 }}>✓ Correct: {q.opts[q.correct]}</p>
                            <p style={{ fontSize:12,color:"#8A9AAA",lineHeight:1.5 }}>📝 {q.rationale}</p>
                          </div>
                          <button onClick={()=>setAiGenerated(aiGenerated.filter(x=>x.id!==q.id))} style={{ background:"#FFF0F1",border:"none",color:"#FF4757",cursor:"pointer",padding:"8px 14px",borderRadius:8,fontWeight:700,fontSize:12,flexShrink:0 }}>Remove</button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
