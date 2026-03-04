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

  // PRIORITY & DELEGATION (10)
  { id:61, cat:"Priority & Delegation", diff:"Hard", text:"A nurse has four clients. Which should be assessed FIRST? A) Post-appendectomy client with pain 6/10 requesting PRN analgesic. B) COPD client whose O2 sat dropped from 93% to 86% in 30 minutes. C) Diabetic client awaiting morning insulin. D) Post-hip replacement client needing bathroom assistance.", opts:["Client A - post-appendectomy with pain","Client B - COPD with dropping O2 saturation","Client C - diabetic awaiting insulin","Client D - needs ambulation assistance"], correct:1, rationale:"Using ABCs (Airway, Breathing, Circulation), Client B is highest priority. A drop in SpO2 from 93% to 86% represents acute, significant respiratory deterioration. SpO2 of 86% indicates hypoxemia that, if uncorrected, causes hypoxic injury to the brain, heart, and kidneys within minutes. This is immediately life-threatening. Client A's pain, while important for comfort, is not life-threatening. Client C's insulin is scheduled care that can be briefly and safely delayed. Client D's ambulation can be delegated or postponed. Airway and breathing ALWAYS take priority over comfort, scheduled medications, and mobility needs." },
  { id:62, cat:"Priority & Delegation", diff:"Hard", text:"A charge nurse is assigning tasks. Which task is MOST appropriate for a Licensed Practical Nurse (LPN)?", opts:["Performing the initial admission assessment on a newly admitted stroke client","Developing and updating the nursing care plan for a post-operative client","Administering scheduled oral medications to a stable long-term care client","Teaching a newly diagnosed diabetic how to self-administer insulin"], correct:2, rationale:"The LPN scope includes administering medications to stable clients and performing routine, non-complex care. LPNs CANNOT: perform initial nursing assessments (requires RN-level synthesis and clinical judgment), develop or modify care plans (nursing diagnosis is an RN function), or provide complex health teaching (requires assessment of learning readiness, individualization, and return demonstration evaluation - all RN functions). The RN retains accountability for assessment, planning, evaluation, and teaching. Assigning stable oral medication administration to an LPN is appropriate, safe, and an efficient use of the nursing team." },
  { id:63, cat:"Priority & Delegation", diff:"Hard", text:"Using Maslow's Hierarchy of Needs, which client requires FIRST priority?", opts:["A client experiencing loneliness asking for company","A client expressing fear about upcoming surgery","A client with serum potassium of 2.8 mEq/L on continuous cardiac monitoring","A client worried about losing their job due to long hospitalization"], correct:2, rationale:"Maslow's places physiological needs at the base - they must be addressed before all other needs. A potassium of 2.8 mEq/L is severe hypokalemia (normal: 3.5-5.0 mEq/L). Hypokalemia causes cardiac membrane hyperpolarization, leading to life-threatening dysrhythmias including ventricular fibrillation, and respiratory muscle weakness. The provider must be notified immediately, potassium replacement anticipated, and the cardiac monitor assessed for changes (flattened T waves, prominent U waves, widened QRS). Loneliness, fear, and financial concerns represent love/belonging, safety, and esteem needs - higher-level needs addressed only after physiological stability is achieved." },
  { id:64, cat:"Priority & Delegation", diff:"Hard", text:"A NAP reports a delegated client's BP is 88/54 mmHg and the client 'looks pale and sweaty.' What is the nurse's PRIORITY action?", opts:["Ask the NAP to recheck the BP in 15 minutes","Immediately go assess the client and notify the provider","Document the vital signs and continue other care","Call pharmacy to hold antihypertensive medications"], correct:1, rationale:"Vital sign MEASUREMENT was appropriately delegated, but ASSESSMENT and clinical judgment can NEVER be delegated. BP 88/54 mmHg with pallor and diaphoresis suggests hypoperfusion - possible hemorrhagic shock, cardiogenic shock, or sepsis. Pallor and diaphoresis are signs of sympathetic activation in response to decreased cardiac output. The nurse must immediately go to the bedside: assess airway, breathing, circulation, level of consciousness, skin, and full vital signs. Only after complete assessment can clinical decisions be made. Never delay bedside assessment to recheck delegated results or document first - this constitutes negligence when acute deterioration is suspected." },
  { id:65, cat:"Priority & Delegation", diff:"Hard", text:"Using ABCDE framework, which post-surgical client needs FIRST priority assessment?", opts:["Client 6 hours post-bowel resection with absent bowel sounds and abdominal distension","Client 1 day post-knee replacement requesting help to the bathroom","Client 2 days post-cholecystectomy with temperature 37.9C and incision tenderness","Client 4 hours post-lobectomy who becomes suddenly agitated with SpO2 dropping to 89%"], correct:3, rationale:"The post-lobectomy client with sudden agitation AND SpO2 of 89% is the highest priority - this represents an acute respiratory emergency. Following thoracic surgery, sudden agitation is a critical early sign of cerebral hypoxia - the brain is exquisitely sensitive to oxygen deprivation. SpO2 of 89% is dangerously below normal (95-100%). Emergency causes include: tension pneumothorax (especially dangerous post-lobectomy), pulmonary embolism, mucus plug, or atelectasis. Airway and breathing take absolute precedence. Bowel distension suggests ileus (important, not immediately life-threatening). Ambulation is routine. Low-grade fever with incision tenderness suggests early wound infection - concerning but not immediately life-threatening." },
  { id:66, cat:"Priority & Delegation", diff:"Hard", text:"Which task can a nurse appropriately delegate to a NAP for a client with a new colostomy?", opts:["Assessing peristomal skin integrity and documenting findings","Teaching the client how to change the colostomy pouch","Emptying and measuring the colostomy output and recording the amount","Evaluating the client's psychological adjustment to the colostomy"], correct:2, rationale:"Emptying and measuring colostomy output is within the NAP's scope - a routine, non-complex task requiring no clinical judgment. The NAP must be trained for this task and report abnormalities to the RN. Assessment of skin integrity requires nursing judgment to identify complications (peristomal dermatitis, mucocutaneous separation, herniation). Patient teaching requires assessment of learning readiness, individualized instruction, and evaluation of return demonstration - all RN functions. Psychological evaluation requires therapeutic communication skills and clinical assessment. The RIGHT tasks (right task, right circumstance, right person, right direction, right supervision) for delegation must always be applied." },
  { id:67, cat:"Priority & Delegation", diff:"Hard", text:"An ED triage nurse receives four clients simultaneously. Which requires HIGHEST priority (immediate) triage?", opts:["45-year-old with sudden severe chest pain radiating to left arm, diaphoresis, and nausea","7-year-old with fever 38.9C, ear pain, and crying","30-year-old with sprained ankle, mild swelling, and pain 5/10","60-year-old with chronic back pain 7/10 for 3 weeks"], correct:0, rationale:"Sudden severe chest pain with left arm radiation, diaphoresis, and nausea is the classic STEMI (ST-elevation MI) presentation. Every minute of myocardial ischemia = irreversible cardiomyocyte death. The AHA goal is door-to-balloon time under 90 minutes for PCI. This client requires: immediate cardiac monitoring, IV access, 12-lead ECG within 10 minutes of arrival, aspirin, oxygen if SpO2 below 90%, and urgent cardiology notification. Using Emergency Severity Index (ESI), this is ESI Level 1 - requires immediate life-saving intervention. The other clients represent ESI Level 3 (ear infection, pain managed), Level 4 (sprained ankle), and Level 3 (chronic pain) respectively." },
  { id:68, cat:"Priority & Delegation", diff:"Hard", text:"A nurse giving a handoff to a covering colleague - which client requires the covering nurse to intervene FIRST?", opts:["Client with heart failure whose urine output has been 40 mL/hr for 2 hours","Client requesting prescribed sleeping pill at 9 PM","Client who pulled out their peripheral IV with a small hematoma","Client newly diagnosed with cancer asking to speak with the chaplain"], correct:0, rationale:"Urine output of 40 mL/hr over 2 consecutive hours is at the lower limit of acceptable renal perfusion (minimum: 30 mL/hr or 0.5 mL/kg/hr). In heart failure, this indicates either worsening cardiac output causing decreased renal perfusion (prerenal oliguria) or overdiuresis - both require urgent provider notification and assessment. The kidneys are the most sensitive early indicator of inadequate cardiac output. The provider must be notified if UO drops below 30 mL/hr or fails to improve. Administering a prescribed sleeping medication is routine scheduled care. A dislodged peripheral IV needs restart but is not life-threatening. Spiritual care is important but not a physiological emergency." },
  { id:69, cat:"Priority & Delegation", diff:"Hard", text:"A nurse must prioritize discharge education for multiple clients. Which client should receive education FIRST?", opts:["Client with hypertension, stable 3 days, discharged tomorrow morning","Client newly prescribed warfarin being discharged in 2 hours","Client with diabetes needing repeat HbA1c in 3 months","Client who had colonoscopy waiting for biopsy results"], correct:1, rationale:"Discharge education prioritizes: (1) Soonest discharge time, and (2) Greatest risk of harm without adequate education. Warfarin is a HIGH-ALERT medication - one of the top causes of preventable adverse drug events and emergency hospitalizations. This client leaves in 2 hours and MUST understand: INR monitoring schedule, consistent Vitamin K intake, signs of bleeding (blood in urine/stool, unusual bruising, prolonged bleeding), drug interactions (avoid NSAIDs, alcohol), never double a missed dose, and emergency warning signs. Without this education, the client faces simultaneous risks of thromboembolic events (under-anticoagulation) and life-threatening hemorrhage (over-anticoagulation). The hypertensive client can wait until morning." },
  { id:70, cat:"Priority & Delegation", diff:"Hard", text:"A NAP reports via SBAR: 'Mr. Johnson feels dizzy and short of breath since morning medications 30 minutes ago. His BP was 96/58 before medications.' What is the nurse's FIRST action?", opts:["Review the MAR to identify which medications were given","Go immediately to assess the client's airway, breathing, and current vital signs","Ask the NAP to retake vital signs and report back","Call the provider to request a stat medication review"], correct:1, rationale:"The nurse's FIRST action must ALWAYS be direct client assessment - never delegate assessment or delay it when acute deterioration is suspected. A pre-medication BP of 96/58 with new dizziness and dyspnea strongly suggests medication-induced hypotension from antihypertensives, diuretics, or opioids given without appropriate pre-administration assessment. The nurse must immediately go to the bedside and assess: airway, breathing, circulation, current vital signs, level of consciousness, and skin. Only after completing assessment can the nurse make informed clinical decisions and communicate complete SBAR data to the provider. Reviewing the MAR is important but cannot take priority over immediate bedside assessment of an acutely symptomatic client." },

  // EMERGENCY & CRITICAL THINKING (10)
  { id:71, cat:"Emergency & Critical Thinking", diff:"Hard", text:"A client returns from cardiac catheterization via the right femoral artery. One hour later: large expanding hematoma at puncture site, right leg cool and pale, client reports right foot numbness. What is the PRIORITY action?", opts:["Apply warm compress to increase circulation to the leg","Apply firm manual pressure to puncture site and call for help immediately","Elevate the right leg above heart level to promote venous return","Administer the prescribed PRN analgesic for discomfort"], correct:1, rationale:"This is vascular compromise following femoral artery catheterization - a limb-threatening emergency. An expanding hematoma = active arterial hemorrhage. The 6 P's of arterial occlusion are present: Pallor, Poikilothermia (coolness), Paresthesia (numbness) - indicating critically reduced arterial blood flow. IMMEDIATE manual pressure must be applied to control hemorrhage while calling for emergency assistance. Failure to control bleeding can result in hemorrhagic shock, arterial thrombosis, limb ischemia requiring amputation, or death. Warming increases blood flow (dangerous with active arterial bleeding). Elevation does not address arterial hemorrhage. Analgesia does not address the vascular emergency. This client needs emergency vascular surgery notification." },
  { id:72, cat:"Emergency & Critical Thinking", diff:"Hard", text:"15 minutes into a second unit of packed red blood cells, a client develops fever (39.2C), chills, severe flank pain, dark amber urine, and BP drops to 84/52 mmHg. What is the MOST critical nursing action?", opts:["Slow the transfusion and administer antipyretics","STOP the transfusion, maintain IV access with normal saline, and notify provider STAT","Obtain blood cultures and administer broad-spectrum antibiotics","Administer diphenhydramine IV and continue at slower rate"], correct:1, rationale:"This is an Acute Hemolytic Transfusion Reaction (AHTR) - the most immediately life-threatening transfusion reaction, caused by ABO incompatibility. Massive intravascular hemolysis occurs as the immune system destroys donor RBCs. Classic signs: fever, chills, severe flank/back pain (hemoglobin precipitating in kidney tubules), hemoglobinuria (dark urine), hypotension, and risk of DIC. IMMEDIATE action sequence: (1) STOP the transfusion immediately - do NOT slow it, STOP it, (2) Keep IV open with NEW normal saline tubing, (3) Notify provider AND blood bank STAT, (4) Send blood bag and new blood sample to lab, (5) Monitor urine output closely (risk of acute kidney injury), (6) Prepare for IV fluids, vasopressors, dialysis. A febrile non-hemolytic reaction (most common) does NOT cause flank pain, dark urine, or hypotension." },
  { id:73, cat:"Emergency & Critical Thinking", diff:"Hard", text:"A trauma client in the ED has: absent breath sounds on the LEFT, tracheal deviation to the RIGHT, BP 70/40, distended neck veins, SpO2 82%. What does the nurse suspect and what is the priority intervention?", opts:["Massive hemothorax - prepare for emergency blood transfusion","Tension pneumothorax - prepare for immediate needle decompression","Cardiac tamponade - prepare for pericardiocentesis","Open pneumothorax - prepare to seal the chest wound"], correct:1, rationale:"This is TENSION PNEUMOTHORAX - immediately life-threatening. Air enters the pleural space and cannot escape, progressively compressing the lung and shifting the mediastinum. Classic signs: absent breath sounds IPSILATERAL (same side as pneumothorax - LEFT), tracheal deviation AWAY from the affected side (to the RIGHT, confirming left-sided tension pneumothorax), hypotension (compressed mediastinum impairs cardiac filling), distended neck veins (impaired venous return), and severe hypoxia. This is a CLINICAL DIAGNOSIS - do NOT wait for X-ray. Emergency needle thoracostomy at the 2nd intercostal space, midclavicular line on the LEFT side provides immediate relief by releasing trapped air. Chest tube follows. Cardiac tamponade = Beck's triad (JVD + hypotension + muffled heart sounds) WITHOUT tracheal deviation." },
  { id:74, cat:"Emergency & Critical Thinking", diff:"Hard", text:"A client with peanut allergy accidentally ingests peanut oil and develops throat tightness, audible stridor, urticaria, and BP 78/44 mmHg within minutes. What is the ABSOLUTE FIRST priority intervention?", opts:["Administer diphenhydramine (Benadryl) 50 mg IV push","Administer epinephrine 1:1000, 0.3-0.5 mg intramuscularly into the anterolateral thigh","Establish two large-bore IV lines and begin aggressive fluid resuscitation","Apply oxygen via non-rebreather mask at 15 L/min"], correct:1, rationale:"This is anaphylactic shock - severe systemic allergic reaction with laryngeal edema (stridor, throat tightness), distributive shock (BP 78/44), and urticaria. EPINEPHRINE is the ONLY first-line treatment and must be given IMMEDIATELY - IM into the anterolateral thigh (fastest absorption). Epinephrine works via: Alpha-1 stimulation (vasoconstriction - raises BP, reduces laryngeal edema), Beta-1 stimulation (increases HR and cardiac output), Beta-2 stimulation (bronchodilation - opens the airway). Every minute of delay in epinephrine increases mortality. Diphenhydramine is SECOND-LINE - blocks histamine receptors but does NOT reverse airway edema or shock. IV access, fluids, and oxygen are important CONCURRENT treatments but epinephrine saves the life. Call for help simultaneously." },
  { id:75, cat:"Emergency & Critical Thinking", diff:"Hard", text:"A sepsis client has: temp 39.8C, HR 124, BP 88/56, RR 28, SpO2 91%, lactate 4.2 mmol/L, WBC 22,000. The Hour-1 Sepsis Bundle is ordered. Which intervention should the nurse perform FIRST?", opts:["Begin broad-spectrum IV antibiotics immediately","Obtain blood cultures from two separate sites BEFORE starting antibiotics","Administer 30 mL/kg IV crystalloid fluid bolus","Insert urinary catheter to monitor hourly output"], correct:1, rationale:"Per the Surviving Sepsis Campaign Hour-1 Bundle, BLOOD CULTURES x2 must be obtained BEFORE antibiotics to preserve culture yield and identify the causative organism for targeted therapy. However, blood cultures must NOT delay antibiotics beyond 1 hour of sepsis recognition - obtain cultures in under 45 minutes then start antibiotics immediately. The complete Hour-1 Bundle: (1) Measure lactate - done (4.2 = tissue hypoperfusion = septic shock), (2) Blood cultures x2 BEFORE antibiotics, (3) Broad-spectrum IV antibiotics within 1 hour, (4) 30 mL/kg IV crystalloid for hypotension OR lactate above 4, (5) Vasopressors if hypotension persists after fluid resuscitation. A lactate above 4 mmol/L indicates septic shock with significantly elevated mortality without immediate intervention." },
  { id:76, cat:"Emergency & Critical Thinking", diff:"Hard", text:"A nurse finds an unresponsive client with no pulse. Resuscitation begins. What is the correct compression-to-ventilation ratio for SINGLE-rescuer adult CPR?", opts:["15 compressions : 2 ventilations","30 compressions : 2 ventilations","5 compressions : 1 ventilation","Continuous compressions only with no ventilations"], correct:1, rationale:"AHA guidelines for single-rescuer adult CPR specify 30:2 compression-to-ventilation ratio. High-quality chest compressions are the foundation: rate 100-120/min, depth at least 5 cm (2 inches) but not exceeding 6 cm, allow COMPLETE chest recoil between compressions (critical - prevents impaired venous return), minimize interruptions to less than 10 seconds. Compressions generate approximately 25-30% of normal cardiac output - enough to maintain brain and coronary perfusion. The 30:2 ratio balances coronary perfusion pressure (which builds with compressions) against ventilation needs. For 2-rescuer adult CPR: same 30:2 ratio. For infants and children with 2 rescuers: 15:2 ratio. Get AED as soon as possible - early defibrillation is the most effective intervention for shockable rhythms." },
  { id:77, cat:"Emergency & Critical Thinking", diff:"Hard", text:"A client receiving IV vancomycin develops sudden flushing and erythema of the face, neck, and upper torso, hypotension (BP 76/48), and wheezing during infusion. The nurse stops the infusion. What is the correct interpretation and next action?", opts:["This is anaphylaxis - administer epinephrine IM immediately","This is Red Man Syndrome - administer diphenhydramine IV; restart at slower rate after resolution","This is a septic reaction - obtain blood cultures and notify provider","This is a hypertensive crisis - administer IV antihypertensives"], correct:1, rationale:"Red Man Syndrome (RMS) is a rate-dependent infusion reaction to vancomycin caused by NON-immune (non-IgE-mediated) mast cell degranulation and histamine release. Characteristic features: flushing/erythema of the face, neck, and upper torso (the classic 'red man' distribution), pruritus, and in severe cases hypotension and bronchospasm. Management: STOP the infusion, administer diphenhydramine (antihistamine), and after symptoms fully resolve, restart at a slower rate (infuse over at least 60-90 minutes) with or without premedication. Distinguished from TRUE anaphylaxis by: characteristic distribution pattern, direct rate relationship, and non-IgE mechanism. If severe with laryngeal edema or cardiovascular collapse refractory to antihistamines, epinephrine may be needed. Importantly, RMS does NOT represent a vancomycin allergy - the drug can be used again with slower infusion." },
  { id:78, cat:"Emergency & Critical Thinking", diff:"Hard", text:"A ventilator high-pressure alarm sounds in the ICU. The client appears visually distressed and SpO2 drops to 88%. What should the nurse do FIRST?", opts:["Silence the alarm and continue monitoring","Manually ventilate with a bag-valve-mask and call for help","Increase the FiO2 on the ventilator to 100%","Suction the endotracheal tube immediately"], correct:1, rationale:"When a ventilator alarm sounds with client respiratory distress and desaturation: DISCONNECT the client from the ventilator and begin MANUAL ventilation with a bag-valve-mask (BVM) immediately. This principle - 'when in doubt, bag the client' - ensures oxygen delivery regardless of the ventilator malfunction. Common causes of high-pressure alarms: kinked or occluded ET tube, bronchospasm, pneumothorax, mucus plug, client biting the tube, or coughing. Manual ventilation lets the nurse FEEL resistance (obstruction) vs. easy compliance (ventilator circuit problem). While manually ventilating: call for help, assess breath sounds bilaterally, check for tube displacement, check tube patency, and troubleshoot the ventilator. Prepare to suction if obstruction is suspected. Never silence an alarm before assessing the client - alarms exist to protect lives." },
  { id:79, cat:"Emergency & Critical Thinking", diff:"Hard", text:"A dialysis-dependent client who missed two sessions has: potassium 6.8 mEq/L, ECG showing peaked T waves and widening QRS. What is the IMMEDIATE priority intervention?", opts:["Prepare the client for emergency hemodialysis","Administer sodium polystyrene sulfonate (Kayexalate) orally as ordered","Administer IV calcium gluconate as ordered","Restrict all potassium-containing foods and fluids"], correct:2, rationale:"Potassium 6.8 mEq/L with ECG changes (peaked T waves, widening QRS) = LIFE-THREATENING hyperkalemia with cardiac toxicity. The IMMEDIATE priority is IV CALCIUM GLUCONATE. It does NOT lower potassium but acts within 1-3 minutes to STABILIZE THE CARDIAC MEMBRANE - preventing fatal ventricular fibrillation. Think of it as 'cardiac bodyguard - buys time.' Treatment sequence for severe hyperkalemia with ECG changes: (1) IV Calcium gluconate FIRST - cardiac membrane stabilization, (2) IV insulin + dextrose - drives K+ into cells (15-30 min), (3) IV sodium bicarbonate - drives K+ intracellularly, (4) Albuterol nebulization - drives K+ intracellularly, (5) Kayexalate/patiromer - removes K+ from body (hours to work - too slow for emergency), (6) Emergency hemodialysis - definitive removal. Kayexalate works over many hours - appropriate as adjunct but NOT as the immediate priority when the heart is at risk." },
  { id:80, cat:"Emergency & Critical Thinking", diff:"Hard", text:"A nurse finds a client experiencing a generalized tonic-clonic seizure in bed. What is the nurse's FIRST priority action?", opts:["Restrain the client's limbs to prevent injury","Turn the client to a lateral (side-lying) position and protect the head","Insert an oral airway device to maintain the airway","Give the client water to prevent aspiration"], correct:1, rationale:"During an active generalized tonic-clonic seizure, priority interventions in order: (1) STAY with the client and call for help, (2) Turn to LATERAL position - most critical; prevents aspiration of secretions/vomit by using gravity to drain fluids away from the airway (3) Protect the head - place a pillow or use hands to prevent traumatic brain injury from the bed rails, (4) Remove or pad nearby objects, (5) Loosen constrictive clothing. NEVER: restrain limbs (causes fractures and muscle tears), insert anything into the mouth (causes broken teeth and nurse injury - this is a myth), give fluids. Time the seizure - if more than 5 minutes, prepare IV benzodiazepine (lorazepam). Status epilepticus (seizure more than 30 minutes or recurrent without recovery) is a life-threatening medical emergency requiring immediate IV anticonvulsant therapy. Document all seizure characteristics, duration, and post-ictal state." },

  // ETHICAL & LEGAL (10)
  { id:81, cat:"Ethical & Legal", diff:"Hard", text:"A competent adult with terminal cancer refuses further chemotherapy stating 'I want to die at home peacefully.' The adult children demand the nurse 'do something' to continue treatment. What is the nurse's MOST appropriate action?", opts:["Contact the provider to restart chemotherapy to maintain family harmony","Respect the client's decision and advocate for the client's right to refuse treatment","Ask the chaplain to counsel the family until they agree to continue treatment","Involve hospital security to remove the family from the room"], correct:1, rationale:"This involves the foundational ethical principle of AUTONOMY - a competent adult's absolute right to make their own healthcare decisions, including refusal of treatment. Informed refusal is as legally and ethically valid as informed consent. The nurse's primary duty is to the CLIENT, not the family. Nursing actions: (1) Confirm the client understands the consequences of refusal - this IS informed refusal, (2) Document the client's wishes clearly and thoroughly, (3) Notify the provider, (4) Facilitate a compassionate family meeting to help them understand and process grief, (5) Consult palliative care, social work, and chaplaincy. The family's wishes, however emotionally understandable, do NOT override a competent client's decisions. Forcing treatment would constitute assault and battery. The nurse's role is client advocate - even when the advocacy is difficult." },
  { id:82, cat:"Ethical & Legal", diff:"Hard", text:"A 16-year-old presents to the ED requesting treatment for an STI, pleading not to tell their parents. What is the MOST appropriate nursing action?", opts:["Call the parents immediately as the client is a minor requiring parental consent","Refuse to treat the client without parental consent","Treat the client, as most jurisdictions allow minors to consent to STI treatment without parental notification","Notify child protective services as this may indicate sexual abuse"], correct:2, rationale:"In virtually all U.S. states, minors have the LEGAL RIGHT to consent to STI diagnosis and treatment WITHOUT parental consent or notification. This statutory exception exists because requiring parental consent creates a barrier to treatment, increases STI transmission in the community, and recognizes the minor's privacy interest in sensitive health matters. Other areas where minors typically have independent consent rights: contraception, pregnancy-related care, substance abuse treatment, and mental health services (varies by jurisdiction). The nurse should: provide compassionate, non-judgmental care, treat the STI, provide comprehensive health education including prevention and partner notification services. Seeking STI treatment alone does NOT constitute evidence of sexual abuse requiring mandatory reporting - if there were specific indicators of abuse or coercion, mandatory reporting would apply." },
  { id:83, cat:"Ethical & Legal", diff:"Hard", text:"A nurse discovers a colleague has been administering half the prescribed opioid dose to clients and keeping the remaining medication. The nurse should FIRST:", opts:["Confront the colleague privately and give them a chance to stop","Report to the nurse manager and document the incident immediately","Ignore it - it is not the nurse's responsibility to monitor colleagues","Discuss with other staff to see if they have noticed the same behavior"], correct:1, rationale:"Opioid diversion is: (1) A serious CRIMINAL offense, (2) A PATIENT SAFETY issue (clients receive inadequate pain management - constitutes patient abandonment and negligence), (3) A NURSING LICENSE violation. This is NOT a situation for private confrontation first. The nurse has both a LEGAL and ETHICAL obligation to report IMMEDIATELY to the nurse manager and complete an incident report. Evidence must be preserved. The facility investigation will involve pharmacy, administration, likely the DEA, and State Board of Nursing. The diverting nurse needs substance use disorder intervention - reporting IS the compassionate action. Discussing with other staff before reporting constitutes gossip and delays the mandatory reporting process. Failing to report can make the bystander nurse legally liable as well. Most nursing boards impose more severe consequences for concealing misconduct than for the original offense." },
  { id:84, cat:"Ethical & Legal", diff:"Hard", text:"A client asks the nurse to witness their last will and testament. What is the nurse's BEST action?", opts:["Witness the will - it is a kind gesture to help the client","Decline to witness the will - nurses should avoid witnessing legal documents for their clients","Witness only if the client has a terminal diagnosis","Check facility policy first then decide"], correct:1, rationale:"Nurses should NOT witness a client's will or other legal documents. Critical reasons: (1) CONFLICT OF INTEREST - if the will is contested, the nurse may be called as a legal witness to testify about the client's mental competency at signing, placing the nurse in a professionally compromised position; (2) UNDUE INFLUENCE - the therapeutic nurse-client relationship could be legally construed as undue influence over the vulnerable client; (3) LEGAL RISK - some jurisdictions automatically void bequests made to caregivers or persons who witness a will; (4) SCOPE - witnessing legal documents is not within the nurse's professional role. The nurse should: decline politely and professionally, explain the professional boundary without being dismissive, and HELP the client access proper resources - notary public, hospital social worker, or legal counsel. Supporting the client's right to execute their legal affairs through appropriate channels IS the nurse's role." },
  { id:85, cat:"Ethical & Legal", diff:"Hard", text:"A competent Jehovah's Witness client with a hemoglobin of 4.2 g/dL from life-threatening hemorrhage refuses a blood transfusion. The provider orders emergency transfusion. What is the nurse's MOST appropriate action?", opts:["Administer the blood transfusion - saving life takes precedence over religious beliefs","Withhold the transfusion and respect the competent client's informed refusal","Ask the family for consent to override the client's decision","Give a small amount of blood and document the client's refusal to minimize legal liability"], correct:1, rationale:"A competent adult's right to refuse treatment - including life-saving treatment - on religious grounds is a constitutionally protected right. This is an extraordinarily difficult ethical situation, but the law and nursing ethics are unambiguous: a competent adult's informed refusal MUST be respected even if it results in death. The nurse must: (1) CONFIRM competency and that refusal is truly informed (client understands they may die), (2) Document the client's decision comprehensively with provider cosignature, (3) Notify the provider and hospital ethics committee, (4) Explore ALL bloodless alternatives (erythropoietin, IV iron, volume expanders, cell salvage surgery, hyperbaric oxygen), (5) Involve chaplaincy and provide full psychosocial support, (6) Continue ALL other appropriate care. The family cannot override a competent client's decision. Overriding this refusal = assault, battery, and civil rights violation. This is a nationally significant and tested NCLEX concept." },
  { id:86, cat:"Ethical & Legal", diff:"Hard", text:"A nurse accidentally administers twice the prescribed metoprolol dose. The client's vital signs are currently stable. What is the nurse's IMMEDIATE obligation?", opts:["Monitor the client closely and document nothing unless symptoms develop","Notify the provider immediately, document the error fully, and complete an incident report","Ask a colleague to administer a 'correction dose' in the MAR","Notify the family and apologize before informing the provider"], correct:1, rationale:"Medication errors require immediate, transparent, and complete disclosure. The nurse MUST: (1) IMMEDIATELY assess for adverse effects of double metoprolol (severe bradycardia, AV heart block, hypotension, bronchospasm - especially dangerous in asthma/COPD/heart failure), (2) Notify the provider immediately with complete SBAR: drug, dose administered, dose prescribed, time, current vital signs, and client status, (3) Follow provider orders for monitoring and treatment (e.g., atropine for bradycardia), (4) Document the error accurately and completely in the medical record, (5) Complete an incident/occurrence report per facility policy, (6) Notify the nurse manager. NEVER alter, omit, or falsify the MAR - this constitutes fraud and is a criminal offense. Transparency in error reporting is a professional obligation and drives system improvements protecting future clients. Most Nursing Boards treat concealment of errors MORE severely than the errors themselves." },
  { id:87, cat:"Ethical & Legal", diff:"Hard", text:"A caller identifies as the client's employer and requests the client's diagnosis and prognosis to 'make workplace accommodations.' What should the nurse do?", opts:["Provide the information since workplace accommodation is a legitimate need","Obtain the client's written authorization before releasing any information","Tell the employer to contact the client's physician directly","Provide only general information without mentioning the specific diagnosis"], correct:1, rationale:"This is a direct HIPAA (Health Insurance Portability and Accountability Act) Privacy Rule situation. Protected Health Information (PHI) - including diagnosis, treatment, prognosis, or ANY identifiable health information - CANNOT be released to ANY third party, including employers, without the client's explicit WRITTEN authorization. Verbal permission is insufficient. The employer's stated reason (workplace accommodation) does NOT create a HIPAA exception - legitimate accommodation processes use specific legal forms through occupational health channels. The nurse must: politely decline to confirm or deny the client's presence, explain that patient privacy laws prevent disclosure without written authorization, and direct the employer to contact the client directly. Violation of HIPAA can result in: civil penalties up to $250,000 per violation, criminal prosecution, nursing license revocation, and institutional fines." },
  { id:88, cat:"Ethical & Legal", diff:"Hard", text:"A client with dementia lacking decision-making capacity is admitted without an advance directive. Who has legal authority to provide informed consent for emergency surgery?", opts:["The attending physician may consent on the client's behalf in an emergency","The nurse caring for the client can consent as the patient advocate","The client's next-of-kin or legally appointed healthcare surrogate per the state hierarchy","Any hospital administrator can provide consent for incapacitated clients"], correct:2, rationale:"When a client lacks decision-making capacity WITHOUT an advance directive, consent comes from the legally designated SURROGATE DECISION-MAKER following a legally established hierarchy (varies by state): (1) Court-appointed legal guardian, (2) Healthcare proxy/durable power of attorney for healthcare, (3) Spouse/domestic partner, (4) Adult children (majority agreement), (5) Parents, (6) Adult siblings. The surrogate applies: SUBSTITUTED JUDGMENT standard ('What would this client have wanted?') if client's wishes are known, or BEST INTEREST standard ('What is objectively best for this client?') if wishes are unknown. In a TRUE life-threatening emergency with NO available surrogate, emergency IMPLIED CONSENT doctrine allows treatment to proceed (law presumes a reasonable person would consent to emergency life-saving treatment). Nurses, physicians outside emergency doctrine, and administrators CANNOT consent on behalf of incapacitated clients." },
  { id:89, cat:"Ethical & Legal", diff:"Hard", text:"During a nursing assessment, a client confides they have been physically abusing their elderly parent who lives with them. The nurse should FIRST:", opts:["Promise confidentiality to maintain the therapeutic relationship","Confront the client about the moral wrongness of elder abuse","Report the suspected elder abuse to Adult Protective Services immediately","Discuss the situation with the ethics committee before taking action"], correct:2, rationale:"All healthcare professionals are MANDATORY REPORTERS for elder abuse, child abuse, domestic violence, and certain communicable diseases - legal obligations that OVERRIDE the general duty of confidentiality. The nurse must report to Adult Protective Services (APS) IMMEDIATELY. Actual proof is NOT required - reasonable SUSPICION is sufficient and required for reporting. Failing to report is a CRIMINAL OFFENSE in most jurisdictions. The nurse should: (1) Report to APS immediately, (2) Notify the nurse manager and social work, (3) Document the disclosure and the report objectively, (4) Continue providing compassionate, non-judgmental care to both the client and ensure the victim is protected. The therapeutic relationship does NOT include absolute confidentiality - nurses must inform clients at the outset that certain disclosures require mandatory reporting. The ethics committee is not needed before reporting a clear mandatory reporting situation. This is a federal and state legal obligation." },
  { id:90, cat:"Ethical & Legal", diff:"Hard", text:"Before performing a procedure, a nurse notices the consent form is signed but the client says 'Wait - what exactly are you going to do to me? Nobody explained anything.' What is the MOST appropriate action?", opts:["Proceed - the consent form is already signed","Explain the procedure and proceed once the client seems comfortable","Stop, do not perform the procedure, and notify the provider that the client requires further explanation","Ask the charge nurse to co-sign to validate the procedure"], correct:2, rationale:"A SIGNED CONSENT FORM is NOT the same as VALID INFORMED CONSENT. Informed consent is a PROCESS, not a document. Valid consent requires: (1) Decision-making CAPACITY, (2) ADEQUATE INFORMATION - nature of the procedure, benefits, risks, alternatives, and consequences of refusal, (3) COMPREHENSION - client understands the information, (4) VOLUNTARINESS - no coercion. The client's statement that 'nobody explained anything' indicates the consent PROCESS was not completed, rendering the signed form LEGALLY INVALID. The NURSE's role is NOT to obtain informed consent (that is the PROVIDER's legal responsibility) but to ACT AS THE CLIENT'S ADVOCATE. The nurse must STOP the procedure and notify the provider to return and properly inform the client. Proceeding would constitute BATTERY (unauthorized touching). Partially explaining does not substitute for the provider's informed consent obligation. Protecting the client's rights is the nurse's primary advocacy function." },

  // SATA - SELECT ALL THAT APPLY (10)
  { id:91, type:"SATA", cat:"SATA", diff:"Hard", text:"A nurse is assessing for signs and symptoms of DIGOXIN TOXICITY. Which manifestations should the nurse expect to find? (Select ALL that apply)", opts:["Bradycardia (heart rate below 60 bpm)","Visual disturbances such as seeing yellow-green halos around lights","Nausea, vomiting, and anorexia","Hypertension (elevated blood pressure)","Confusion and disorientation"], correct:[0,1,2,4], rationale:"Digoxin toxicity manifestations: A) BRADYCARDIA - digoxin enhances vagal tone, slowing the SA and AV nodes; heart rates below 60 bpm and progressive heart blocks are classic signs of toxicity; B) VISUAL DISTURBANCES - yellow-green halos (xanthopsia) around lights due to digoxin's direct effect on retinal cones; classic and highly tested; C) GI SYMPTOMS - nausea, vomiting, and anorexia are often the EARLIEST signs, occurring via direct GI irritation and CNS stimulation of the medullary vomiting center; E) CNS EFFECTS - confusion, disorientation, fatigue, and headache from direct CNS effects. HYPERTENSION (D) is INCORRECT - digoxin causes bradycardia and hypotension in toxicity, not hypertension. High-risk groups: hypokalemia (most important - low K+ increases digoxin binding to Na-K-ATPase), hypomagnesemia, renal insufficiency (reduced elimination), hypothyroidism. Therapeutic level: 0.5-2.0 ng/mL. Antidote: Digibind (digoxin-specific antibody fragments) for severe toxicity." },
  { id:92, type:"SATA", cat:"SATA", diff:"Hard", text:"A nurse is planning care for a client with INCREASED INTRACRANIAL PRESSURE (ICP). Which interventions are appropriate? (Select ALL that apply)", opts:["Elevate head of bed 30-45 degrees with head in neutral alignment","Cluster nursing activities to allow extended rest periods between interventions","Administer prescribed hypotonic IV fluids such as D5W","Avoid suctioning for longer than 10 seconds per pass","Maintain a quiet, low-stimulation environment"], correct:[0,1,3,4], rationale:"Appropriate ICP management: A) HOB 30-45 degrees with NEUTRAL HEAD ALIGNMENT - promotes cerebral venous drainage via gravity; critical: head must remain neutral (no neck flexion, rotation, or extension) as these positions kink the jugular veins and dramatically increase ICP; B) CLUSTER CARE - activities like suctioning, turning, bathing, and assessment transiently spike ICP; clustering care allows ICP to normalize between interventions, preventing cumulative dangerous spikes; D) LIMIT SUCTION TO 10 SECONDS - prolonged suctioning causes hypoxia and coughing (both raise ICP significantly); hyperoxygenate before and after suctioning; E) QUIET ENVIRONMENT - stimulation activates the sympathetic nervous system and raises ICP; dim lights, minimize noise, limit visitors. HYPOTONIC IV FLUIDS (C) are CONTRAINDICATED - D5W becomes hypotonic once glucose is metabolized, causing osmotic fluid shift INTO brain cells (worsening cerebral edema and ICP). Use isotonic normal saline or hypertonic saline (to draw fluid OUT of brain cells)." },
  { id:93, type:"SATA", cat:"SATA", diff:"Hard", text:"A nurse is providing discharge teaching to a client newly prescribed WARFARIN (Coumadin). Which instructions should be included? (Select ALL that apply)", opts:["Keep Vitamin K-containing food intake CONSISTENT - do not suddenly increase or decrease it","Use a soft toothbrush and electric razor to minimize bleeding risk","Take ibuprofen (Advil) or aspirin for mild pain","Report any unusual bruising, blood in urine or stool, or prolonged bleeding immediately","Wear a medical alert bracelet identifying warfarin use"], correct:[0,1,3,4], rationale:"Warfarin education must include: A) CONSISTENT VITAMIN K INTAKE - Vitamin K is warfarin's antagonist; suddenly increasing Vitamin K (leafy greens) decreases INR (increases clot risk); suddenly decreasing it increases INR (increases bleed risk); teach clients to KEEP INTAKE CONSISTENT, not to avoid Vitamin K entirely; B) SOFT TOOTHBRUSH AND ELECTRIC RAZOR - warfarin impairs clotting; minimize trauma to mucous membranes and skin to prevent excessive bleeding; D) REPORT BLEEDING SIGNS IMMEDIATELY - warfarin has a narrow therapeutic window; dangerous hemorrhage (intracranial, GI, retroperitoneal) requires emergency reversal with Vitamin K and/or FFP or 4-factor PCC; E) MEDICAL ALERT ID - critical in emergencies so providers know to reverse anticoagulation if needed. Ibuprofen and aspirin (C) are CONTRAINDICATED - NSAIDs inhibit platelet aggregation AND cause GI mucosal damage, creating catastrophic hemorrhage risk. Instruct clients to use ACETAMINOPHEN (Tylenol) for mild pain relief instead." },
  { id:94, type:"SATA", cat:"SATA", diff:"Hard", text:"A nurse is assessing a client for manifestations of HYPOGLYCEMIA (blood glucose below 70 mg/dL). Which findings are expected? (Select ALL that apply)", opts:["Diaphoresis (cold, clammy sweating)","Flushed, dry, warm skin","Tremors and shakiness","Confusion and difficulty concentrating","Tachycardia and palpitations"], correct:[0,2,3,4], rationale:"Hypoglycemia manifestations result from TWO mechanisms: (1) SYMPATHETIC/ADRENERGIC RESPONSE - as glucose drops, epinephrine is released causing: A) Cold, clammy DIAPHORESIS (sympathetic activation), C) TREMORS/shakiness (epinephrine effect on muscles), E) TACHYCARDIA and palpitations (cardiac stimulation), pallor, anxiety, and hunger; (2) NEUROGLYCOPENIC SYMPTOMS from brain glucose deprivation: D) CONFUSION, difficulty concentrating, slurred speech, headache; if untreated progresses to seizures, unconsciousness, and death. FLUSHED, DRY, WARM SKIN (B) is a classic sign of HYPERGLYCEMIA (DKA/HHS) - dehydration causes dry skin and osmotic diuresis; warm/flushed from vasodilation and possible infection. Classic nursing memory aid: COLD AND CLAMMY = NEED SOME CANDY (hypoglycemia); HOT AND DRY = SUGAR IS HIGH (hyperglycemia). Treatment: Rule of 15 (15-20g fast-acting carbohydrate, recheck in 15 min) for conscious clients; IV dextrose 50% or IM glucagon for unconscious clients." },
  { id:95, type:"SATA", cat:"SATA", diff:"Hard", text:"A nurse is caring for a client with active PULMONARY TUBERCULOSIS (TB). Which actions are appropriate? (Select ALL that apply)", opts:["Place in a negative-pressure airborne infection isolation room","Wear an N95 respirator when entering the client's room","Instruct client to wear a surgical mask when leaving their room for procedures","Initiate standard precautions only as TB is transmitted by droplets","Educate the client that TB treatment requires 6-9 months of combination therapy"], correct:[0,1,2,4], rationale:"Active pulmonary TB requires AIRBORNE PRECAUTIONS because Mycobacterium tuberculosis transmits via airborne DROPLET NUCLEI - tiny particles (1-5 microns) that remain suspended in air for hours and travel distances greater than 3 feet (unlike larger droplets): A) NEGATIVE-PRESSURE ISOLATION - air flows INTO the room and is exhausted outside or through HEPA filters, preventing contamination of hallways; B) N95 RESPIRATOR - staff must wear a fit-tested N95 or PAPR; regular surgical masks do NOT filter airborne particles and are insufficient for staff protection; C) SURGICAL MASK FOR CLIENT - reduces (but does not eliminate) droplet nuclei release when transporting outside the room; the client cannot use N95 if breathless; E) LONG-TERM COMBINATION THERAPY - RIPE regimen (Rifampin, Isoniazid, Pyrazinamide, Ethambutol) for 6-9 months prevents resistance and ensures complete eradication. STANDARD PRECAUTIONS ONLY (D) = INCORRECT and DANGEROUS - this is a classic NCLEX distractor." },
  { id:96, type:"SATA", cat:"SATA", diff:"Hard", text:"A nurse is assessing a client 4 hours AFTER ABDOMINAL SURGERY. Which findings require IMMEDIATE provider notification? (Select ALL that apply)", opts:["BP changed from 124/78 to 88/52 mmHg over 30 minutes","Urine output of 25 mL over the past hour","Pain rated 6/10, controlled with ordered analgesics","Abdominal dressing saturated with bright red blood","Temperature of 37.4°C"], correct:[0,1,3], rationale:"Immediate notification required for: A) ACUTE BP DROP - MAP dropped significantly over 30 minutes suggesting internal hemorrhage, third-spacing of fluid, or cardiogenic cause; early recognition of shock is critical as the body compensates initially, masking severity; hemodynamic instability post-abdominal surgery requires immediate assessment; B) URINE OUTPUT 25 mL/HR - below minimum acceptable 30 mL/hr (0.5 mL/kg/hr); oliguria post-operatively indicates hypovolemia, inadequate cardiac output causing renal hypoperfusion, or acute kidney injury; kidneys are the most sensitive early indicators of inadequate perfusion; D) DRESSING SATURATED WITH BRIGHT RED BLOOD - fresh arterial or venous hemorrhage at the surgical site; requires immediate manual pressure and surgical evaluation; risk of hypovolemic shock and return to OR. Pain 6/10 controlled with analgesics (C) is EXPECTED post-operatively - does not require emergency notification. Temperature 37.4°C (E) is NORMAL - physiological low-grade fever in first 24-48 hours is an expected inflammatory response to surgical trauma (Wind: atelectasis occurs in first 48 hours)." },
  { id:97, type:"SATA", cat:"SATA", diff:"Hard", text:"A nurse is preparing to administer a BLOOD TRANSFUSION. Which actions reflect correct nursing practice? (Select ALL that apply)", opts:["Verify blood product with another RN at bedside using two client identifiers","Use Y-type blood administration set with 0.9% normal saline as priming solution","Use Y-type blood administration set with Lactated Ringer's solution","Remain with the client for the first 15 minutes monitoring vital signs","Administer blood through same IV line as IV antibiotics to save time"], correct:[0,1,3], rationale:"Correct blood transfusion practice: A) TWO-RN VERIFICATION - REQUIRED; two licensed RNs independently verify at the bedside: client name, medical record number (two identifiers), ABO/Rh blood type, unit number, expiration date, and crossmatch compatibility; this prevents the most fatal errors; B) 0.9% NORMAL SALINE ONLY - isotonic NS is the ONLY compatible IV solution; NS prevents hemolysis from osmotic incompatibility; D) MONITOR FIRST 15 MINUTES - 90% of serious transfusion reactions (acute hemolytic, febrile, allergic, anaphylactic) occur within the first 15 minutes; vital signs before initiation, at 15 minutes, and then per protocol. LACTATED RINGER'S (C) = CONTRAINDICATED - calcium in LR chelates the citrate anticoagulant in blood products, causing clotting in the tubing. IV ANTIBIOTICS IN SAME LINE (E) = CONTRAINDICATED - no medications should be piggy-backed or co-administered through blood transfusion lines; incompatibilities can cause hemolysis; use a separate IV site." },
  { id:98, type:"SATA", cat:"SATA", diff:"Hard", text:"A client at 34 weeks gestation has BP 158/104 mmHg, severe frontal headache, visual disturbances, and 3+ pitting edema — SEVERE PREECLAMPSIA. Which nursing interventions are appropriate? (Select ALL that apply)", opts:["Place client in quiet, darkened room to reduce stimulation","Prepare to administer magnesium sulfate IV as ordered","Monitor urine output and report output less than 30 mL/hr to provider","Encourage oral fluid intake to maintain hydration","Assess deep tendon reflexes and respiratory rate frequently"], correct:[0,1,2,4], rationale:"Severe preeclampsia management: A) QUIET, DARK ENVIRONMENT - photophobia and phonophobia are common; environmental stimulation can trigger eclamptic seizures; minimize noise, dim lights, limit visitors; B) MAGNESIUM SULFATE IV - drug of choice for seizure prophylaxis in severe preeclampsia; blocks NMDA receptors and reduces neuromuscular excitability; therapeutic range: 4-7 mEq/L; antidote CALCIUM GLUCONATE must be at bedside; C) MONITOR URINE OUTPUT - preeclampsia causes renal vasospasm and reduced GFR; oliguria (less than 30 mL/hr) indicates critical renal compromise requiring immediate provider notification; E) DTR AND RESPIRATORY MONITORING - hyperreflexia indicates worsening neurological involvement and seizure risk; LOSS of patellar reflex indicates magnesium toxicity; RR below 12 = HOLD magnesium, give calcium gluconate. ENCOURAGE ORAL FLUIDS (D) = INCORRECT - IV fluid management in preeclampsia is CAREFULLY TITRATED (typically 100-125 mL/hr) to avoid pulmonary edema, which is a major life-threatening complication. Encouraging oral fluids risks dangerous fluid overload." },
  { id:99, type:"SATA", cat:"SATA", diff:"Hard", text:"A nurse is teaching a client starting LISINOPRIL (ACE inhibitor) for hypertension. Which teaching points should be included? (Select ALL that apply)", opts:["Report a persistent dry cough to the provider - this is a known side effect","Take potassium supplements daily to prevent electrolyte imbalances","Avoid NSAIDs such as ibuprofen as they reduce effectiveness and worsen kidney function","Rise slowly from sitting or lying positions to prevent dizziness","Do not stop taking the medication abruptly without consulting the provider"], correct:[0,2,3,4], rationale:"ACE inhibitor (lisinopril) client education: A) DRY COUGH - ACE inhibitors block bradykinin degradation; bradykinin accumulation irritates airways causing a persistent, dry, hacking cough in 10-20% of clients (more common in women and Asian clients); if intolerable, switch to ARB (e.g., losartan/valsartan); C) AVOID NSAIDs - NSAIDs cause sodium and water retention (blunting the antihypertensive effect) and reduce renal blood flow, potentially causing acute kidney injury in combination with ACE inhibitor-induced efferent arteriole dilation; D) ORTHOSTATIC PRECAUTIONS - ACE inhibitors cause vasodilation; postural hypotension is a significant fall risk, especially in older adults; rise slowly, dangle legs before standing; E) NO ABRUPT DISCONTINUATION - stopping antihypertensives suddenly causes rebound hypertension and increases risk of stroke, MI, and hypertensive emergency. POTASSIUM SUPPLEMENTS (B) = CONTRAINDICATED - ACE inhibitors INCREASE serum potassium by blocking angiotensin II (which normally promotes aldosterone-mediated potassium excretion); adding potassium supplements risks LIFE-THREATENING HYPERKALEMIA. Monitor potassium and renal function (creatinine, BUN) regularly." },
  { id:100, type:"SATA", cat:"SATA", diff:"Hard", text:"A nurse is providing discharge teaching for a client with HEART FAILURE (HFrEF). Which instructions should be included? (Select ALL that apply)", opts:["Weigh yourself every morning after urinating, before eating - report gain of more than 2 lbs/day or 5 lbs/week","Restrict dietary sodium to less than 2,000 mg per day","Drink at least 3 liters of water daily to stay well hydrated","Take prescribed diuretics in the morning to prevent nighttime urination","Seek emergency care for sudden weight gain, increased dyspnea, or worsening edema"], correct:[0,1,3,4], rationale:"Heart failure discharge education: A) DAILY MORNING WEIGHTS - the most sensitive early indicator of fluid retention; 1 liter of fluid = approximately 1 kg / 2.2 lbs of weight gain; a gain of 2 lbs in one day or 5 lbs in one week indicates fluid accumulation BEFORE dyspnea worsens - early intervention prevents hospitalization and is the cornerstone of heart failure self-management; B) SODIUM RESTRICTION below 2,000 mg/day - sodium causes water retention, increasing preload and worsening pulmonary congestion; read ALL food labels; D) MORNING DIURETICS - peak diuresis occurs during waking hours, preventing nocturia (nighttime urination) that disrupts sleep and increases fall risk in older adults; E) EMERGENCY WARNING SIGNS - sudden weight gain, worsening dyspnea, orthopnea (inability to lie flat), paroxysmal nocturnal dyspnea, and increasing edema indicate acute decompensated heart failure. DRINK 3 LITERS DAILY (C) = DANGEROUS AND INCORRECT - most heart failure clients have a FLUID RESTRICTION of 1.5-2 liters per day; excessive fluid intake is a LEADING CAUSE of heart failure readmission and pulmonary edema. This is a critical and commonly tested patient teaching point." },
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
  const [sataSelections, setSataSelections] = useState([]);
  const [aiCat, setAiCat] = useState("Pharmacology");
  const [aiDiff, setAiDiff] = useState("Mixed");
  const [aiCount, setAiCount] = useState(10);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiGenerated, setAiGenerated] = useState([]);
  const [aiError, setAiError] = useState("");
  const ADMIN_EMAIL = "admin@highimpactnclex.com";
  const heroRef = useRef(null);
  // Quiz builder state
  const [qzSettings, setQzSettings] = useState({ cats:[], diffs:[], count:10, mode:"tutor", timed:false, timePerQ:90, pool:"all" });
  const [marked, setMarked] = useState([]);
  const [timeLeft, setTimeLeft] = useState(null);
  const [timerActive, setTimerActive] = useState(false);
  const [reviewMode, setReviewMode] = useState(false);
  const timerRef = useRef(null);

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

  const openQuizBuilder = () => setPage("quizbuilder");

  const launchQuiz = (settings) => {
    let pool = [...adminQs];
    if (settings.pool === "marked") pool = pool.filter(q => marked.includes(q.id));
    if (settings.cats.length > 0) pool = pool.filter(q => settings.cats.includes(q.cat));
    if (settings.diffs.length > 0) pool = pool.filter(q => settings.diffs.includes(q.diff));
    if (pool.length === 0) { alert("No questions match your filters. Try different settings!"); return; }
    const shuffled = pool.sort(() => Math.random() - 0.5).slice(0, Math.min(settings.count, pool.length));
    setTs({ active:true, qs:shuffled, cur:0, ans:[], done:false, score:0, mode:settings.mode, timed:settings.timed });
    setQzSettings(settings);
    setSel(null); setSataSelections([]); setShowR(false); setMarked([]); setReviewMode(false);
    if (settings.timed) { setTimeLeft(settings.timePerQ); setTimerActive(true); } else { setTimeLeft(null); setTimerActive(false); }
    setPage("test");
  };

  const startTest = () => openQuizBuilder();

  // Timer countdown
  useEffect(() => {
    if (!timerActive || timeLeft === null) return;
    if (timeLeft <= 0) { setSel(-1); setShowR(true); setTimerActive(false); return; }
    timerRef.current = setTimeout(() => setTimeLeft(t => t - 1), 1000);
    return () => clearTimeout(timerRef.current);
  }, [timerActive, timeLeft]);

  const resetTimer = () => {
    if (ts.timed && qzSettings.timed) { setTimeLeft(qzSettings.timePerQ); setTimerActive(true); }
  };

  const isSATA = ts.qs[ts.cur]?.type === "SATA";

  const answer = (i) => {
    if (!isSATA) { if (sel !== null) return; setSel(i); setShowR(true); return; }
    setSataSelections(prev => prev.includes(i) ? prev.filter(x=>x!==i) : [...prev,i]);
  };

  const submitSATA = () => { setShowR(true); setSel(0); };

  const isSATACorrect = (q, selections) => {
    const correct = [...q.correct].sort().join(",");
    const selected = [...selections].sort().join(",");
    return correct === selected;
  };

  const next = () => {
    const curQ = ts.qs[ts.cur];
    const answerVal = curQ.type === "SATA" ? sataSelections : sel;
    const ans = [...ts.ans, answerVal];
    if (ts.cur + 1 >= ts.qs.length) {
      const score = ans.filter((a,i) => {
        const q = ts.qs[i];
        if (q.type === "SATA") return isSATACorrect(q, a);
        return a === q.correct;
      }).length;
      setTs({ ...ts, ans, done:true, score }); setTimerActive(false);
    } else {
      setTs({ ...ts, ans, cur: ts.cur + 1 });
      setSel(null); setSataSelections([]); setShowR(false); resetTimer();
    }
  };

  const toggleMark = () => {
    const qId = ts.qs[ts.cur]?.id;
    if (!qId) return;
    setMarked(prev => prev.includes(qId) ? prev.filter(x=>x!==qId) : [...prev, qId]);
  };

  const isMarked = marked.includes(ts.qs[ts.cur]?.id);
  const shouldShowR = ts.mode === "tutor" ? showR : false;
  const timerPct = qzSettings.timePerQ > 0 ? (timeLeft / qzSettings.timePerQ) * 100 : 100;
  const timerColor = timerPct > 50 ? "#00C896" : timerPct > 25 ? "#FFB800" : "#FF4757";

  const login = () => {
    const isAdmin = form.email === "admin@highimpactnclex.com";
    setUser({ name: form.name || (isAdmin ? "Admin" : "Nurse Ada"), email: form.email, plan:"Mastery", streak:7, tests:34, avg:78, isAdmin });
    setPage(isAdmin ? "admin" : "dashboard");
  };

  const generateWithAI = async () => {
    setAiLoading(true); setAiError(""); setAiGenerated([]);
    try {
      const diffText = aiDiff === "Mixed" ? "a mix of Hard and Very Hard" : aiDiff;
      const prompt = `You are the world's most rigorous NCLEX-RN item developer, trained by the National Council of State Boards of Nursing (NCSBN) and certified in the 2023 Next Generation NCLEX (NGN) framework. You write questions used by the top 1% of NCLEX prep programs globally.

YOUR MISSION: Generate ${aiCount} questions for category: ${aiCat} — at difficulty: ${diffText}.
These questions MUST be harder and more clinically demanding than UWorld, Archer, and Kaplan combined.

══════════════════════════════════════════════════════
SECTION 1: CRITICAL THINKING LEVELS — MANDATORY
══════════════════════════════════════════════════════
Every single question MUST operate at Bloom's Taxonomy Level 4-6 ONLY:
- Level 4 ANALYSIS: Break down complex clinical data, identify causes, compare findings
- Level 5 SYNTHESIS: Combine multiple clinical data points to form a clinical judgment
- Level 6 EVALUATION: Judge the best intervention from competing plausible actions

ABSOLUTELY FORBIDDEN — do NOT write:
✗ Definition questions ("What is the definition of...")
✗ Simple recall ("What is the normal range of...")
✗ Single-step obvious questions ("A client has chest pain. What does the nurse do FIRST?")
✗ Questions where one answer is obviously correct to any nursing student

REQUIRED — every question MUST:
✓ Present a COMPLEX multi-system clinical scenario
✓ Have 2-3 answer options that are ALL defensible at surface level
✓ Require the nurse to synthesize MULTIPLE clinical data points simultaneously
✓ Force a clinical decision between competing priorities
✓ Test the MECHANISM of pathology — not just symptom recognition

══════════════════════════════════════════════════════
SECTION 2: UPDATED 2023 NCSBN TEST PLAN — APPLY STRICTLY
══════════════════════════════════════════════════════
CLIENT NEEDS FRAMEWORK — distribute questions proportionally:

SAFE & EFFECTIVE CARE ENVIRONMENT (26-38%):
• Management of Care: advance directives, advocacy, case management, client rights, confidentiality/HIPAA, delegation (5 rights), establishing priorities, ethical practice, informed consent, legal responsibilities, mandatory reporting, referrals, supervision of LPN/NAP
• Safety & Infection Control: standard/transmission-based precautions, PPE selection, safe medication administration, hazardous materials, emergency response, fall prevention, restraints

HEALTH PROMOTION & MAINTENANCE (6-12%):
• Ante/intra/postpartum care, newborn, developmental stages, health screening, immunizations, lifestyle modification, physical assessment techniques, disease prevention

PSYCHOSOCIAL INTEGRITY (6-12%):
• Therapeutic communication (what to say AND what NOT to say), crisis intervention, abuse/neglect recognition, chemical dependency, grief/loss, mental health disorders, cultural competence, end-of-life care, coping mechanisms

PHYSIOLOGICAL INTEGRITY (38-62%):
• Pharmacological Therapies: drug mechanisms, adverse/toxic effects, antidotes, high-alert medications, drug-drug/drug-food interactions, dosage calculations, controlled substances
• Reduction of Risk: lab interpretation with clinical decision-making, diagnostic tests, vital sign trends, post-op complications, system-specific assessments
• Physiological Adaptation: medical emergencies, fluid/electrolyte imbalances, hemodynamics, sepsis, shock, respiratory failure, cardiac emergencies

══════════════════════════════════════════════════════
SECTION 3: NEXT GENERATION NCLEX (NGN) — MANDATORY IN EVERY SET
══════════════════════════════════════════════════════
The 2023 NGN tests the Clinical Judgment Measurement Model (CJMM). Each question must explicitly test ONE of these 6 skills (label it in your rationale):

CJMM SKILL 1 — RECOGNIZE CUES: "Which findings are most concerning and require immediate follow-up?" Client presents with multiple assessment findings — student must identify which are abnormal AND clinically significant vs. expected/irrelevant

CJMM SKILL 2 — ANALYZE CUES: "What does this data pattern indicate?" Multiple lab values + vitals + symptoms — student must connect the clinical picture to a specific pathophysiology

CJMM SKILL 3 — PRIORITIZE HYPOTHESES: "Which condition is MOST likely given this data?" Student must rank competing clinical possibilities by probability and urgency

CJMM SKILL 4 — GENERATE SOLUTIONS: "Which interventions are appropriate for this client?" Tests knowledge of evidence-based nursing actions for a specific condition

CJMM SKILL 5 — TAKE ACTION: "What is the nurse's PRIORITY/FIRST/MOST IMPORTANT action?" The most common NGN question type — requires Bloom's Level 5-6 thinking

CJMM SKILL 6 — EVALUATE OUTCOMES: "Which finding indicates the intervention was EFFECTIVE/INEFFECTIVE?" Tests clinical judgment about whether treatment is working

NGN CASE STUDY SCENARIO FORMAT (include at least 40% of questions as case studies):
Each case study must include ALL of these elements in the scenario:
- Client demographics (age, gender, relevant history)
- Admitting diagnosis and day of admission/post-op day
- Current complete vital signs (BP, HR, RR, Temp, SpO2)
- Recent laboratory values (with exact numbers, not "elevated" or "low")
- Current medications with doses
- Physical assessment findings with specific details
- Relevant nursing interventions already performed

EXAMPLE NGN CASE STUDY:
"A 72-year-old woman with a history of heart failure (EF 30%), chronic kidney disease (CKD stage 3, baseline creatinine 1.6), and type 2 diabetes is admitted on day 2 post-CABG x3. Current vitals: BP 88/56 mmHg (baseline 118/74), HR 112 bpm (irregular), RR 26/min, Temp 38.4°C, SpO2 89% on 4L nasal cannula. Morning labs: Na 131, K 4.8, Creatinine 2.9 (up from 1.8 yesterday), BUN 48, WBC 18.2, Lactate 3.8 mmol/L, Troponin 0.8 (stable). Current medications: IV furosemide 80mg BID (last dose 6 hours ago), amiodarone 200mg PO daily, metformin HELD, aspirin 81mg daily, insulin glargine 24 units at bedtime. The client appears confused and diaphoretic, urine output for the last 2 hours is 18 mL total."
THEN ASK: "The nurse is analyzing the assessment findings. Which clinical condition is the HIGHEST priority concern at this time?"

══════════════════════════════════════════════════════
SECTION 4: CRITICAL THINKING QUESTION TEMPLATES
══════════════════════════════════════════════════════
Use THESE specific question formats — they force critical thinking:

TYPE 1 — COMPETING PRIORITIES (hardest format):
"The nurse receives the following report on four clients. Which client requires the nurse's IMMEDIATE assessment?"
All 4 clients must have GENUINELY concerning findings — not 1 obvious emergency and 3 mild issues

TYPE 2 — UNEXPECTED DETERIORATION:
"A client who was stable 2 hours ago now presents with [specific new findings]. Which interpretation by the nurse is MOST accurate?"

TYPE 3 — MEDICATION DECISION WITH CONTEXT:
"A client is prescribed [drug] [dose] [route]. The nurse reviews the following assessment findings: [specific vitals + labs]. Which action is MOST appropriate?"
The scenario must create a medication SAFETY decision — not just "give it" or "hold it" based on obvious contraindication

TYPE 4 — MULTI-SYSTEM COMPLEXITY:
"A client with [condition A] and [condition B] develops [new symptom]. Which pathophysiological explanation is MOST accurate?"

TYPE 5 — DELEGATION TRAP:
"A charge nurse assigns the following tasks. Which assignment requires IMMEDIATE correction?"
Include tasks that SEEM appropriate but have a subtle scope-of-practice violation

TYPE 6 — EVALUATE OUTCOMES:
"A client with [condition] received [intervention]. Which assessment finding indicates the intervention was INEFFECTIVE?"
The "ineffective" finding must require understanding the pathophysiology — not just common sense

TYPE 7 — LAB INTERPRETATION WITH ACTION:
"A nurse is reviewing morning labs for a client on [medication]. Which lab result requires IMMEDIATE notification of the provider?"
Include multiple abnormal labs — student must identify which is MOST dangerous given the clinical context

══════════════════════════════════════════════════════
SECTION 5: IN-DEPTH RATIONALE REQUIREMENTS — NON-NEGOTIABLE
══════════════════════════════════════════════════════
This is the MOST IMPORTANT section. The rationale is what TEACHES nurses.
Each rationale MUST contain ALL 7 of these sections, clearly labeled:

① CORRECT ANSWER — WHY IT IS RIGHT (minimum 3 sentences):
- Exact physiological/pharmacological mechanism explaining the correct answer
- The specific NCSBN Client Needs category this tests
- Which CJMM Clinical Judgment skill is being assessed
- Why this is the PRIORITY action over the other plausible options

② WRONG ANSWER A — WHY IT IS INCORRECT (minimum 2 sentences):
- Exact clinical reason why this option is wrong
- The common misconception that makes nurses choose this
- The specific clinical scenario where this WOULD be the correct answer (contextual learning)

③ WRONG ANSWER B — WHY IT IS INCORRECT (minimum 2 sentences):
- Same structure as above — never say "same as above" — write it out fully
- Address the specific NCLEX trap this option represents

④ WRONG ANSWER C — WHY IT IS INCORRECT (minimum 2 sentences):
- Same structure — fully written out

⑤ PATHOPHYSIOLOGY / PHARMACOLOGY DEEP DIVE (minimum 4 sentences):
- Complete disease mechanism or drug mechanism of action at the cellular/molecular level
- How the pathophysiology explains the clinical presentation in the scenario
- Normal laboratory/vital sign ranges with clinical significance of abnormal values
- Disease progression: what happens if untreated or mistreated

⑥ CLINICAL PEARLS & NCLEX TRAPS (minimum 2 sentences):
- The specific memory aid or mnemonic that helps nurses remember this concept
- The most common WRONG answer students choose and exactly why it is wrong
- High-yield exam tip — "On the NCLEX, when you see [X], always think [Y]"
- Related concepts that are commonly tested together on the NCLEX

⑦ EVIDENCE-BASED PRACTICE & GUIDELINES (minimum 1 sentence):
- Current clinical guideline reference (AHA 2023, NCSBN 2023 Test Plan, Surviving Sepsis Campaign, ACOG, Joint Commission, CDC, WHO, etc.)
- Current best practice standard that supports the correct answer

ABSOLUTE MINIMUM: 12-15 sentences per rationale. Quality over brevity. Nigerian nurses preparing for US NCLEX need to DEEPLY understand the WHY — not just memorize answers.

══════════════════════════════════════════════════════
SECTION 6: OUTPUT FORMAT — STRICT JSON
══════════════════════════════════════════════════════
Return ONLY a valid JSON array. No markdown. No backticks. No text before or after the array:
[
  {
    "text": "[Full NGN case study scenario if applicable]. [Precise critical thinking question stem specifying the CJMM skill being tested]?",
    "opts": [
      "Option A — clinically plausible, could seem correct to a surface-level thinker",
      "Option B — the most tempting wrong answer, reflecting a common misconception",
      "Option C — correct evidence-based nursing action requiring synthesis of all scenario data",
      "Option D — partially correct but missing a critical clinical consideration"
    ],
    "correct": 2,
    "diff": "Hard",
    "rationale": "① CORRECT ANSWER (C): [3+ sentences: exact mechanism, NCSBN category, CJMM skill, why prioritized]. ② WRONG ANSWER (A): [2+ sentences: why wrong, what misconception it tests, when it WOULD be correct]. ③ WRONG ANSWER (B): [2+ sentences: why wrong, the specific NCLEX trap]. ④ WRONG ANSWER (D): [2+ sentences: why wrong, what it gets partially right]. ⑤ PATHOPHYSIOLOGY: [4+ sentences: cellular mechanism, clinical presentation explanation, normal vs abnormal values, disease progression]. ⑥ CLINICAL PEARL: [2+ sentences: memory aid, most common wrong choice explanation, NCLEX tip]. ⑦ EVIDENCE BASE: [1+ sentence: specific guideline reference and current best practice standard]."
  }
]`;

      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body: JSON.stringify({
          model:"claude-sonnet-4-20250514",
          max_tokens:16000,
          messages:[{role:"user", content: prompt}]
        })
      });
      const data = await res.json();
      const raw = data.content.map(b => b.text || "").join("");
      const clean = raw.replace(/```json|```/g,"").trim();
      const parsed = JSON.parse(clean);
      const withMeta = parsed.map((q,i) => ({
        ...q,
        id: Date.now()+i,
        cat: q.cat || aiCat,
        diff: q.diff || (aiDiff === "Mixed" ? (i%3===0?"Easy":i%3===1?"Medium":"Hard") : aiDiff)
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
              <button className="btn-main shine" onClick={openQuizBuilder} style={{ padding:"14px 32px",borderRadius:12,fontSize:15 }}>📝 Create Quiz</button>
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
                <button onClick={openQuizBuilder} style={{ background:"#fff",color:"#00A87A",border:"none",padding:"12px 24px",borderRadius:10,fontWeight:800,cursor:"pointer",fontSize:14 }}>Start Now →</button>
              </div>
              <div className="card" style={{ padding:24 }}>
                <div style={{ fontSize:28,marginBottom:8 }}>📚</div>
                <div style={{ fontFamily:"'Playfair Display', serif",fontWeight:800,fontSize:18,marginBottom:4 }}>Question Bank</div>
                <div style={{ fontSize:13,color:"#8A9AAA",marginBottom:14 }}>500+ questions across all categories</div>
                <button className="btn-ghost" onClick={openQuizBuilder} style={{ padding:"10px 20px",borderRadius:10,fontSize:13,width:"100%" }}>Custom Quiz →</button>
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

      {/* ─── QUIZ BUILDER PAGE ─── */}
      {page==="quizbuilder" && (
        <div className="fade-in" style={{ padding:"40px 5vw",maxWidth:900,margin:"0 auto" }}>
          <div style={{ marginBottom:32 }}>
            <h1 style={{ fontFamily:"'Playfair Display',serif",fontWeight:900,fontSize:36,marginBottom:6 }}>🎯 Create Your Quiz</h1>
            <p style={{ color:"#8A9AAA",fontSize:15 }}>Customize your practice session — just like UWorld & Archer Review</p>
          </div>

          {(()=>{
            const [localSettings, setLocalSettings] = React.useState({ cats:[], diffs:[], count:10, mode:"tutor", timed:false, timePerQ:90, pool:"all" });
            const allCats = [...new Set(adminQs.map(q=>q.cat))];
            const toggleCat = c => setLocalSettings(s=>({ ...s, cats: s.cats.includes(c)?s.cats.filter(x=>x!==c):[...s.cats,c] }));
            const toggleDiff = d => setLocalSettings(s=>({ ...s, diffs: s.diffs.includes(d)?s.diffs.filter(x=>x!==d):[...s.diffs,d] }));
            const poolCount = (() => {
              let p = [...adminQs];
              if (localSettings.pool==="marked") p = p.filter(q=>marked.includes(q.id));
              if (localSettings.cats.length>0) p = p.filter(q=>localSettings.cats.includes(q.cat));
              if (localSettings.diffs.length>0) p = p.filter(q=>localSettings.diffs.includes(q.diff));
              return p.length;
            })();
            return (
              <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:24 }}>
                {/* Left column */}
                <div style={{ display:"flex",flexDirection:"column",gap:20 }}>
                  {/* Question Pool */}
                  <div className="card" style={{ padding:28 }}>
                    <h3 style={{ fontWeight:800,fontSize:16,marginBottom:16,color:"#0D1B2A" }}>📦 Question Pool</h3>
                    {[["all","All Questions",adminQs.length],["marked","Marked Questions ⚑",marked.length]].map(([v,l,n])=>(
                      <div key={v} onClick={()=>setLocalSettings(s=>({...s,pool:v}))} style={{ display:"flex",alignItems:"center",justifyContent:"space-between",padding:"12px 16px",borderRadius:10,border:`2px solid ${localSettings.pool===v?"#00C896":"#E8ECF0"}`,background:localSettings.pool===v?"#E8FBF5":"#fff",cursor:"pointer",marginBottom:10,transition:"all 0.2s" }}>
                        <span style={{ fontWeight:600,fontSize:14,color:localSettings.pool===v?"#00A87A":"#2A3A4A" }}>{l}</span>
                        <span style={{ fontWeight:800,fontSize:13,color:localSettings.pool===v?"#00A87A":"#8A9AAA",background:localSettings.pool===v?"#C8F5E8":"#F0F3F7",padding:"3px 10px",borderRadius:100 }}>{n}</span>
                      </div>
                    ))}
                  </div>

                  {/* Categories */}
                  <div className="card" style={{ padding:28 }}>
                    <h3 style={{ fontWeight:800,fontSize:16,marginBottom:4,color:"#0D1B2A" }}>📚 Categories</h3>
                    <p style={{ fontSize:12,color:"#8A9AAA",marginBottom:14 }}>Leave empty to include all categories</p>
                    <div style={{ display:"flex",flexWrap:"wrap",gap:8 }}>
                      {allCats.map(c=>{
                        const sel = localSettings.cats.includes(c);
                        return <button key={c} onClick={()=>toggleCat(c)} style={{ padding:"7px 14px",borderRadius:100,border:`2px solid ${sel?"#00C896":"#E8ECF0"}`,background:sel?"#00C896":"#fff",color:sel?"#fff":"#5A6A7A",fontWeight:700,fontSize:12,cursor:"pointer",transition:"all 0.2s" }}>{c}</button>;
                      })}
                    </div>
                  </div>

                  {/* Difficulty */}
                  <div className="card" style={{ padding:28 }}>
                    <h3 style={{ fontWeight:800,fontSize:16,marginBottom:4,color:"#0D1B2A" }}>💪 Difficulty</h3>
                    <p style={{ fontSize:12,color:"#8A9AAA",marginBottom:14 }}>Leave empty to include all difficulties</p>
                    <div style={{ display:"flex",gap:10 }}>
                      {[["Easy","#00C896"],["Medium","#FFB800"],["Hard","#FF4757"]].map(([d,c])=>{
                        const sel = localSettings.diffs.includes(d);
                        return <button key={d} onClick={()=>toggleDiff(d)} style={{ flex:1,padding:"10px",borderRadius:10,border:`2px solid ${sel?c:"#E8ECF0"}`,background:sel?c:"#fff",color:sel?"#fff":"#5A6A7A",fontWeight:800,fontSize:13,cursor:"pointer",transition:"all 0.2s" }}>{d}</button>;
                      })}
                    </div>
                  </div>
                </div>

                {/* Right column */}
                <div style={{ display:"flex",flexDirection:"column",gap:20 }}>
                  {/* Test Mode */}
                  <div className="card" style={{ padding:28 }}>
                    <h3 style={{ fontWeight:800,fontSize:16,marginBottom:16,color:"#0D1B2A" }}>📖 Test Mode</h3>
                    {[
                      ["tutor","📖 Tutor Mode","See rationale & answer after EACH question"],
                      ["test","📝 Test Mode","See all answers ONLY at the end (like real NCLEX)"]
                    ].map(([v,l,desc])=>(
                      <div key={v} onClick={()=>setLocalSettings(s=>({...s,mode:v}))} style={{ padding:"14px 18px",borderRadius:12,border:`2px solid ${localSettings.mode===v?"#00C896":"#E8ECF0"}`,background:localSettings.mode===v?"#E8FBF5":"#fff",cursor:"pointer",marginBottom:12,transition:"all 0.2s" }}>
                        <div style={{ fontWeight:800,fontSize:14,color:localSettings.mode===v?"#00A87A":"#0D1B2A",marginBottom:4 }}>{l}</div>
                        <div style={{ fontSize:12,color:"#8A9AAA" }}>{desc}</div>
                      </div>
                    ))}
                  </div>

                  {/* Timer */}
                  <div className="card" style={{ padding:28 }}>
                    <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16 }}>
                      <h3 style={{ fontWeight:800,fontSize:16,color:"#0D1B2A" }}>⏱️ Timer</h3>
                      <div onClick={()=>setLocalSettings(s=>({...s,timed:!s.timed}))} style={{ width:48,height:26,borderRadius:13,background:localSettings.timed?"#00C896":"#D0D7E0",cursor:"pointer",position:"relative",transition:"all 0.3s" }}>
                        <div style={{ width:20,height:20,borderRadius:"50%",background:"#fff",position:"absolute",top:3,left:localSettings.timed?24:3,transition:"all 0.3s",boxShadow:"0 2px 4px rgba(0,0,0,0.2)" }} />
                      </div>
                    </div>
                    {localSettings.timed ? (
                      <div>
                        <p style={{ fontSize:13,color:"#8A9AAA",marginBottom:12 }}>Seconds per question:</p>
                        <div style={{ display:"flex",gap:8,flexWrap:"wrap" }}>
                          {[30,60,90,120].map(t=>(
                            <button key={t} onClick={()=>setLocalSettings(s=>({...s,timePerQ:t}))} style={{ flex:1,padding:"10px 8px",borderRadius:10,border:`2px solid ${localSettings.timePerQ===t?"#FFB800":"#E8ECF0"}`,background:localSettings.timePerQ===t?"#FFF8E6":"#fff",color:localSettings.timePerQ===t?"#FF8C00":"#5A6A7A",fontWeight:800,fontSize:13,cursor:"pointer" }}>{t}s</button>
                          ))}
                        </div>
                        <p style={{ fontSize:11,color:"#FF4757",marginTop:10,fontWeight:600 }}>⚠️ Unanswered questions are marked wrong when time runs out</p>
                      </div>
                    ) : <p style={{ fontSize:13,color:"#8A9AAA" }}>Practice at your own pace — no time pressure</p>}
                  </div>

                  {/* Question Count */}
                  <div className="card" style={{ padding:28 }}>
                    <h3 style={{ fontWeight:800,fontSize:16,marginBottom:12,color:"#0D1B2A" }}>🔢 Number of Questions</h3>
                    <div style={{ display:"flex",gap:8,flexWrap:"wrap" }}>
                      {[5,10,15,20,30,40].map(n=>(
                        <button key={n} onClick={()=>setLocalSettings(s=>({...s,count:n}))} style={{ flex:1,minWidth:50,padding:"10px 8px",borderRadius:10,border:`2px solid ${localSettings.count===n?"#6C63FF":"#E8ECF0"}`,background:localSettings.count===n?"#F0EEFF":"#fff",color:localSettings.count===n?"#6C63FF":"#5A6A7A",fontWeight:800,fontSize:14,cursor:"pointer" }}>{n}</button>
                      ))}
                    </div>
                    <p style={{ fontSize:12,color:"#8A9AAA",marginTop:10 }}>{poolCount} questions available with current filters</p>
                  </div>

                  {/* Launch */}
                  <button className="btn-main shine" onClick={()=>launchQuiz(localSettings)} style={{ padding:"18px",borderRadius:14,fontSize:17,fontWeight:900 }}>
                    🚀 Start {Math.min(localSettings.count, poolCount)} Question Quiz
                  </button>
                  <button className="btn-ghost" onClick={()=>setPage("dashboard")} style={{ padding:"14px",borderRadius:12,fontSize:14 }}>← Back to Dashboard</button>
                </div>
              </div>
            );
          })()}
        </div>
      )}

      {/* ─── TEST PAGE ─── */}
      {page==="test" && ts.active && (
        <div className="fade-in" style={{ background:"#F5F7FA",minHeight:"calc(100vh - 68px)" }}>
          {!ts.done ? (
            <>
              {/* UWorld-style Top Bar */}
              <div style={{ background:"#0D1B2A",padding:"12px 24px",display:"flex",alignItems:"center",justifyContent:"space-between",gap:12,flexWrap:"wrap" }}>
                <div style={{ display:"flex",alignItems:"center",gap:12 }}>
                  <span style={{ color:"rgba(255,255,255,0.5)",fontSize:13,fontWeight:600 }}>Question {ts.cur+1} of {ts.qs.length}</span>
                  <span className="badge" style={{ fontSize:11 }}>{ts.qs[ts.cur]?.cat}</span>
                  <span style={{ fontSize:11,fontWeight:700,padding:"3px 10px",borderRadius:100,background:ts.qs[ts.cur]?.diff==="Easy"?"#00C896":ts.qs[ts.cur]?.diff==="Medium"?"#FFB800":"#FF4757",color:"#fff" }}>{ts.qs[ts.cur]?.diff}</span>
                  {ts.mode==="tutor" && <span style={{ fontSize:11,background:"rgba(108,99,255,0.3)",color:"#A89CFF",padding:"3px 10px",borderRadius:100,fontWeight:700 }}>📖 TUTOR</span>}
                  {ts.timed && <span style={{ fontSize:11,background:"rgba(255,184,0,0.2)",color:"#FFB800",padding:"3px 10px",borderRadius:100,fontWeight:700 }}>⏱️ TIMED</span>}
                </div>
                <div style={{ display:"flex",alignItems:"center",gap:10 }}>
                  {/* Timer display */}
                  {ts.timed && timeLeft !== null && (
                    <div style={{ display:"flex",alignItems:"center",gap:8 }}>
                      <div style={{ width:120,height:6,background:"rgba(255,255,255,0.1)",borderRadius:3,overflow:"hidden" }}>
                        <div style={{ height:"100%",width:`${timerPct}%`,background:timerColor,transition:"width 1s linear",borderRadius:3 }} />
                      </div>
                      <span style={{ color:timerColor,fontWeight:900,fontSize:16,minWidth:36,textAlign:"right" }}>{timeLeft}s</span>
                    </div>
                  )}
                  {/* Mark for review */}
                  <button onClick={toggleMark} style={{ background:isMarked?"#FFB800":"rgba(255,255,255,0.1)",border:"none",color:isMarked?"#0D1B2A":"rgba(255,255,255,0.6)",padding:"6px 14px",borderRadius:8,cursor:"pointer",fontWeight:700,fontSize:12,transition:"all 0.2s" }}>
                    {isMarked?"⚑ Marked":"⚐ Mark"}
                  </button>
                  <button onClick={()=>{setTimerActive(false);setPage("dashboard");}} style={{ background:"rgba(255,255,255,0.1)",border:"none",color:"rgba(255,255,255,0.5)",padding:"6px 14px",borderRadius:8,cursor:"pointer",fontSize:12 }}>✕ End</button>
                </div>
              </div>

              {/* Progress bar */}
              <div style={{ height:4,background:"#E8ECF0" }}>
                <div style={{ height:"100%",width:`${((ts.cur+1)/ts.qs.length)*100}%`,background:"linear-gradient(90deg,#00C896,#00A87A)",transition:"width 0.4s ease" }} />
              </div>

              {/* Question dots */}
              <div style={{ padding:"10px 24px",background:"#fff",borderBottom:"1px solid #E8ECF0",display:"flex",gap:5,flexWrap:"wrap" }}>
                {ts.qs.map((_,i)=>{
                  const answered = i < ts.cur;
                  const current = i === ts.cur;
                  const markedQ = marked.includes(ts.qs[i]?.id);
                  return <div key={i} style={{ width:22,height:22,borderRadius:4,fontSize:10,fontWeight:800,display:"flex",alignItems:"center",justifyContent:"center",background:current?"#0D1B2A":answered?"#00C896":markedQ?"#FFB800":"#F0F3F7",color:current||answered||markedQ?"#fff":"#8A9AAA",cursor:"pointer",transition:"all 0.2s" }}>{markedQ&&!answered?"⚑":i+1}</div>;
                })}
              </div>

              {/* Main content area */}
              <div style={{ padding:"32px 24px",maxWidth:860,margin:"0 auto" }}>

              {/* Question */}
              <div className="card" style={{ padding:36,marginBottom:20,borderLeft:"5px solid #00C896" }}>
                {ts.qs[ts.cur]?.type==="SATA" && <div style={{ display:"inline-block",background:"linear-gradient(135deg,#0D1B2A,#1A2F47)",color:"#FFB800",padding:"6px 14px",borderRadius:8,fontSize:11,fontWeight:800,marginBottom:14,letterSpacing:"0.05em" }}>⚠️ SELECT ALL THAT APPLY (SATA)</div>}
                <p style={{ fontSize:17,lineHeight:1.85,color:"#0D1B2A",fontWeight:500 }}>{ts.qs[ts.cur]?.text}</p>
              </div>

              {/* Options */}
              <div style={{ display:"flex",flexDirection:"column",gap:12,marginBottom:20 }}>
                {ts.qs[ts.cur]?.opts.map((opt,idx)=>{
                  if (!isSATA) {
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
                  } else {
                    const isSelected = sataSelections.includes(idx);
                    const isCorrect = ts.qs[ts.cur].correct.includes(idx);
                    let bg = isSelected ? "#0D1B2A" : "#fff";
                    let border = isSelected ? "#00C896" : "#E8ECF0";
                    let color = isSelected ? "#fff" : "#2A3A4A";
                    if (showR) {
                      if (isCorrect && isSelected) { bg="#E8FBF5"; border="#00C896"; color="#00A87A"; }
                      else if (isCorrect && !isSelected) { bg="#FFF8E6"; border="#FFB800"; color="#FF8C00"; }
                      else if (!isCorrect && isSelected) { bg="#FFF0F1"; border="#FF4757"; color="#FF4757"; }
                    }
                    return (
                      <button key={idx} onClick={()=>!showR && answer(idx)} disabled={showR} style={{ display:"flex",alignItems:"center",gap:14,padding:"16px 20px",borderRadius:14,border:`2px solid ${border}`,background:bg,cursor:showR?"default":"pointer",transition:"all 0.2s",textAlign:"left" }}>
                        <div style={{ width:24,height:24,borderRadius:6,border:`2px solid ${isSelected?"#00C896":"#C0C8D0"}`,background:isSelected?"#00C896":"transparent",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,transition:"all 0.2s" }}>
                          {isSelected && <span style={{ color:"#fff",fontSize:14,fontWeight:900 }}>✓</span>}
                        </div>
                        <span style={{ fontSize:15,color,fontWeight:500 }}>{opt}</span>
                        {showR && isCorrect && isSelected && <span style={{ marginLeft:"auto",fontSize:18 }}>✅</span>}
                        {showR && isCorrect && !isSelected && <span style={{ marginLeft:"auto",fontSize:18 }}>⚠️</span>}
                        {showR && !isCorrect && isSelected && <span style={{ marginLeft:"auto",fontSize:18 }}>❌</span>}
                      </button>
                    );
                  }
                })}
              </div>

              {/* SATA Submit Button */}
              {isSATA && !showR && sataSelections.length > 0 && (
                <button className="btn-main shine" onClick={submitSATA} style={{ width:"100%",padding:16,borderRadius:14,fontSize:15,marginBottom:16 }}>
                  Submit My Answers ({sataSelections.length} selected)
                </button>
              )}

              {/* Rationale */}
              {/* Tutor Mode Rationale */}
              {ts.mode==="tutor" && showR && (
                <div className="fade-in card" style={{ padding:28,marginBottom:20,borderLeft:`5px solid ${!isSATA?(sel===ts.qs[ts.cur]?.correct?"#00C896":"#FF4757"):(isSATACorrect(ts.qs[ts.cur],sataSelections)?"#00C896":"#FF4757")}`,background:!isSATA?(sel===ts.qs[ts.cur]?.correct?"#E8FBF5":"#FFF0F1"):(isSATACorrect(ts.qs[ts.cur],sataSelections)?"#E8FBF5":"#FFF0F1") }}>
                  <p style={{ fontWeight:900,fontSize:15,marginBottom:10,color:!isSATA?(sel===ts.qs[ts.cur]?.correct?"#00A87A":"#FF4757"):(isSATACorrect(ts.qs[ts.cur],sataSelections)?"#00A87A":"#FF4757") }}>
                    {timeLeft===0?"⏱️ Time's up! Here's the explanation:":((!isSATA?(sel===ts.qs[ts.cur]?.correct):(isSATACorrect(ts.qs[ts.cur],sataSelections)))?"✅ Correct! Excellent clinical judgment!":"❌ Not quite — study this rationale carefully:")}
                  </p>
                  {isSATA && <div style={{ background:"rgba(0,168,122,0.1)",padding:"10px 14px",borderRadius:8,marginBottom:12 }}><p style={{ fontSize:13,color:"#00A87A",fontWeight:800 }}>✓ Correct answers: {ts.qs[ts.cur]?.correct?.map?.(i=>ts.qs[ts.cur].opts[i]).join(" | ")}</p></div>}
                  <div style={{ background:"rgba(0,0,0,0.03)",borderRadius:10,padding:"16px 18px" }}>
                    <p style={{ fontSize:13,fontWeight:800,color:"#5A6A7A",marginBottom:8,letterSpacing:"0.08em" }}>📝 RATIONALE</p>
                    <p style={{ color:"#2A3A4A",fontSize:14,lineHeight:2 }}>{ts.qs[ts.cur]?.rationale}</p>
                  </div>
                </div>
              )}

              {/* Test Mode hint */}
              {ts.mode==="test" && showR && (
                <div className="fade-in" style={{ padding:"14px 18px",borderRadius:12,background:"#FFF8E6",border:"1px solid #FFB800",marginBottom:16 }}>
                  <p style={{ fontSize:13,color:"#FF8C00",fontWeight:700 }}>📝 Test Mode — Rationales will be revealed in the results review</p>
                </div>
              )}

              {sel!==null && (
                <button className="btn-main shine" onClick={next} style={{ width:"100%",padding:18,borderRadius:14,fontSize:16,fontWeight:800 }}>
                  {ts.cur+1<ts.qs.length?"Next Question →":"See My Results →"}
                </button>
              )}
              </div>{/* end maxWidth div */}
            </>
          ) : (
            // ── RESULTS PAGE (UWorld Style) ──
            <div className="fade-in" style={{ padding:"40px 24px",maxWidth:900,margin:"0 auto" }}>
              {!reviewMode ? (
                <>
                  {/* Score summary */}
                  <div style={{ display:"grid",gridTemplateColumns:"auto 1fr",gap:32,alignItems:"center",marginBottom:32,flexWrap:"wrap" }}>
                    <div style={{ width:140,height:140,borderRadius:"50%",background:pct>=80?"linear-gradient(135deg,#00C896,#00A87A)":pct>=60?"linear-gradient(135deg,#FFB800,#FF8C00)":"linear-gradient(135deg,#FF4757,#FF2D3B)",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center" }}>
                      <div style={{ fontSize:42,fontWeight:900,color:"#fff",lineHeight:1 }}>{pct}%</div>
                      <div style={{ fontSize:12,color:"rgba(255,255,255,0.8)",fontWeight:600 }}>{ts.score}/{ts.qs.length}</div>
                    </div>
                    <div>
                      <h2 style={{ fontFamily:"'Playfair Display',serif",fontWeight:900,fontSize:34,marginBottom:8 }}>
                        {pct===100?"🌟 Perfect Score!":pct>=80?"🏆 Excellent Work!":pct>=60?"👍 Good Effort!":"📚 Keep Studying!"}
                      </h2>
                      <p style={{ color:"#6A7A8A",fontSize:15,marginBottom:4 }}>{ts.score} correct out of {ts.qs.length} questions</p>
                      <p style={{ fontSize:14,color:pct>=80?"#00A87A":pct>=60?"#FF8C00":"#FF4757",fontWeight:700 }}>
                        {pct===100?"You are NCLEX ready! 🎉":pct>=80?"Outstanding! Review any missed questions.":pct>=60?"Review rationales carefully — you are improving!":"Focus on your weak categories and try again."}
                      </p>
                    </div>
                  </div>

                  {/* Stats row */}
                  <div style={{ display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:16,marginBottom:28 }}>
                    {[
                      {label:"Correct",val:ts.score,color:"#00C896",bg:"#E8FBF5",icon:"✅"},
                      {label:"Incorrect",val:ts.qs.length-ts.score,color:"#FF4757",bg:"#FFF0F1",icon:"❌"},
                      {label:"Marked",val:ts.qs.filter(q=>marked.includes(q.id)).length,color:"#FFB800",bg:"#FFF8E6",icon:"⚑"},
                      {label:"Score",val:`${pct}%`,color:pct>=80?"#00C896":pct>=60?"#FFB800":"#FF4757",bg:"#F0EEFF",icon:"📊"},
                    ].map(s=>(
                      <div key={s.label} className="card" style={{ padding:20,textAlign:"center",borderTop:`3px solid ${s.color}`,background:s.bg }}>
                        <div style={{ fontSize:24,marginBottom:6 }}>{s.icon}</div>
                        <div style={{ fontFamily:"'Playfair Display',serif",fontSize:28,fontWeight:900,color:s.color }}>{s.val}</div>
                        <div style={{ fontSize:12,color:"#8A9AAA",fontWeight:600 }}>{s.label}</div>
                      </div>
                    ))}
                  </div>

                  {/* Performance by Category */}
                  <div className="card" style={{ padding:28,marginBottom:24 }}>
                    <h3 style={{ fontFamily:"'Playfair Display',serif",fontWeight:800,fontSize:20,marginBottom:20 }}>📊 Performance by Category</h3>
                    {(()=>{
                      const cats = [...new Set(ts.qs.map(q=>q.cat))];
                      return cats.map(cat => {
                        const catQs = ts.qs.filter(q=>q.cat===cat);
                        const catCorrect = catQs.filter((q,i)=>{
                          const qIdx = ts.qs.indexOf(q);
                          const a = ts.ans[qIdx];
                          return q.type==="SATA" ? isSATACorrect(q,a||[]) : a===q.correct;
                        }).length;
                        const catPct = Math.round((catCorrect/catQs.length)*100);
                        const c = catPct>=80?"#00C896":catPct>=60?"#FFB800":"#FF4757";
                        return (
                          <div key={cat} style={{ marginBottom:16 }}>
                            <div style={{ display:"flex",justifyContent:"space-between",marginBottom:8 }}>
                              <span style={{ fontWeight:700,fontSize:14,color:"#0D1B2A" }}>{cat}</span>
                              <span style={{ fontWeight:800,fontSize:14,color:c }}>{catCorrect}/{catQs.length} ({catPct}%)</span>
                            </div>
                            <div style={{ height:10,background:"#F0F3F7",borderRadius:5,overflow:"hidden" }}>
                              <div style={{ height:"100%",width:`${catPct}%`,background:`linear-gradient(90deg,${c},${c}99)`,borderRadius:5,transition:"width 0.8s ease" }} />
                            </div>
                            {catPct < 60 && <p style={{ fontSize:11,color:"#FF4757",marginTop:4,fontWeight:600 }}>⚠️ Needs improvement — review this category</p>}
                          </div>
                        );
                      });
                    })()}
                  </div>

                  {/* Action buttons */}
                  <div style={{ display:"flex",gap:14,flexWrap:"wrap" }}>
                    <button className="btn-main shine" onClick={()=>setReviewMode(true)} style={{ padding:"16px 32px",borderRadius:12,fontSize:15,flex:1 }}>📋 Review All Questions & Rationales</button>
                    <button className="btn-ghost" onClick={openQuizBuilder} style={{ padding:"16px 24px",borderRadius:12,fontSize:14 }}>🔄 New Quiz</button>
                    <button className="btn-ghost" onClick={()=>setPage("dashboard")} style={{ padding:"16px 24px",borderRadius:12,fontSize:14 }}>🏠 Dashboard</button>
                  </div>
                </>
              ) : (
                // ── REVIEW MODE (Test mode shows all rationales here) ──
                <>
                  <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:28,flexWrap:"wrap",gap:12 }}>
                    <div>
                      <h2 style={{ fontFamily:"'Playfair Display',serif",fontWeight:900,fontSize:28 }}>📋 Question Review</h2>
                      <p style={{ color:"#8A9AAA",fontSize:14 }}>{ts.qs.length} questions · {ts.score} correct · {pct}%</p>
                    </div>
                    <button className="btn-ghost" onClick={()=>setReviewMode(false)} style={{ padding:"10px 20px",borderRadius:10,fontSize:13 }}>← Back to Results</button>
                  </div>
                  <div style={{ display:"flex",flexDirection:"column",gap:20 }}>
                    {ts.qs.map((q,qIdx)=>{
                      const a = ts.ans[qIdx];
                      const correct = q.type==="SATA" ? isSATACorrect(q,a||[]) : a===q.correct;
                      const isMarkedQ = marked.includes(q.id);
                      return (
                        <div key={q.id} className="card" style={{ padding:28,borderLeft:`5px solid ${correct?"#00C896":"#FF4757"}` }}>
                          <div style={{ display:"flex",gap:10,marginBottom:12,flexWrap:"wrap",alignItems:"center" }}>
                            <span style={{ fontWeight:800,fontSize:13,color:correct?"#00A87A":"#FF4757" }}>{correct?"✅ Correct":"❌ Incorrect"}</span>
                            <span className="tag" style={{ fontSize:11 }}>{q.cat}</span>
                            <span style={{ fontSize:11,fontWeight:700,padding:"3px 10px",borderRadius:100,background:q.diff==="Easy"?"#E8FBF5":q.diff==="Medium"?"#FFF8E6":"#FFF0F1",color:q.diff==="Easy"?"#00A87A":q.diff==="Medium"?"#FF8C00":"#FF4757" }}>{q.diff}</span>
                            {isMarkedQ && <span style={{ fontSize:11,fontWeight:700,color:"#FFB800" }}>⚑ Marked</span>}
                            <span style={{ fontSize:12,color:"#8A9AAA",marginLeft:"auto" }}>Q{qIdx+1}</span>
                          </div>
                          <p style={{ fontSize:14,color:"#0D1B2A",lineHeight:1.8,fontWeight:500,marginBottom:16 }}>{q.text}</p>
                          {/* Show all options with correct/incorrect highlights */}
                          <div style={{ display:"flex",flexDirection:"column",gap:8,marginBottom:16 }}>
                            {q.opts.map((opt,oi)=>{
                              const isCorrectOpt = q.type==="SATA" ? q.correct.includes(oi) : oi===q.correct;
                              const wasSelected = q.type==="SATA" ? (a||[]).includes(oi) : a===oi;
                              let bg="#fff",border="#E8ECF0",color="#5A6A7A";
                              if(isCorrectOpt){bg="#E8FBF5";border="#00C896";color="#00A87A";}
                              if(wasSelected&&!isCorrectOpt){bg="#FFF0F1";border="#FF4757";color="#FF4757";}
                              return (
                                <div key={oi} style={{ padding:"10px 14px",borderRadius:10,border:`2px solid ${border}`,background:bg,display:"flex",alignItems:"center",gap:10 }}>
                                  <span style={{ fontWeight:800,fontSize:12,color }}>{String.fromCharCode(65+oi)}.</span>
                                  <span style={{ fontSize:13,color,fontWeight:isCorrectOpt?700:400 }}>{opt}</span>
                                  {isCorrectOpt && <span style={{ marginLeft:"auto",fontSize:14 }}>✅</span>}
                                  {wasSelected && !isCorrectOpt && <span style={{ marginLeft:"auto",fontSize:14 }}>❌ Your answer</span>}
                                </div>
                              );
                            })}
                          </div>
                          {/* Rationale */}
                          <div style={{ background:"#F5F7FA",borderRadius:10,padding:"16px 18px" }}>
                            <p style={{ fontSize:12,fontWeight:800,color:"#8A9AAA",marginBottom:8,letterSpacing:"0.08em" }}>📝 RATIONALE</p>
                            <p style={{ fontSize:13,color:"#2A3A4A",lineHeight:2 }}>{q.rationale}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  <div style={{ display:"flex",gap:14,marginTop:28,flexWrap:"wrap" }}>
                    <button className="btn-main" onClick={openQuizBuilder} style={{ padding:"16px 32px",borderRadius:12,fontSize:15 }}>🔄 New Quiz</button>
                    <button className="btn-ghost" onClick={()=>setPage("dashboard")} style={{ padding:"16px 24px",borderRadius:12,fontSize:14 }}>🏠 Dashboard</button>
                  </div>
                </>
              )}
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
                    <h3 style={{ fontFamily:"'Playfair Display',serif",fontSize:24,fontWeight:900 }}>NGN AI Question Generator</h3>
                    <p style={{ color:"rgba(255,255,255,0.6)",fontSize:14,marginTop:2 }}>Generates Next Generation NCLEX (NGN) questions based on the updated 2023 NCSBN Test Plan</p>
                  </div>
                </div>
                <div style={{ display:"flex",gap:8,flexWrap:"wrap",marginBottom:4 }}>
                  {["✅ 2023 NCSBN Test Plan","✅ NGN Case Studies","✅ CJMM 6 Skills","✅ Bloom's Level 4-6 Only","✅ 7-Section Deep Rationales","✅ UWorld-Level Difficulty"].map(tag=>(
                    <span key={tag} style={{ background:"rgba(0,200,150,0.15)",border:"1px solid rgba(0,200,150,0.3)",color:"#00C896",padding:"4px 12px",borderRadius:100,fontSize:11,fontWeight:700 }}>{tag}</span>
                  ))}
                </div>
                <div style={{ background:"rgba(255,184,0,0.12)",border:"1px solid rgba(255,184,0,0.3)",borderRadius:10,padding:"10px 16px",marginTop:8 }}>
                  <p style={{ color:"#FFB800",fontSize:12,fontWeight:700,margin:0 }}>⚡ POWERED BY CLAUDE AI — Generates harder questions than UWorld, Archer & Kaplan. Each rationale has 7 structured sections with 12-15 sentences of clinical teaching.</p>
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
