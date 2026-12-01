export type SlideItem = {
  label: string;
  title: string;
  detail?: string;
  value?: string;
  amount?: number;
};

export type ProjectSlide = {
  section: string;
  title: string;
  lead: string;
  body?: string;
  points?: string[];
  visual: {
    kind: 'cards' | 'flow' | 'bars';
    heading: string;
    items: SlideItem[];
    note?: string;
  };
};

export type ProjectPresentation = {
  eyebrow: string;
  lead: string;
  slides: ProjectSlide[];
};

export const projectPresentations: Record<string, ProjectPresentation> = {
  sara: {
    eyebrow: 'Medical AI · Learning platform',
    lead: 'A radiology learning platform built to help medical students reason through a case before settling on a diagnosis.',
    slides: [
      {
        section: 'Project overview',
        title: 'Radiology practice, one reasoned step at a time',
        lead: 'SARa turns image reading into a guided learning session: observe, explain, compare possibilities, then conclude.',
        body: 'The product is designed for medical students who need deliberate practice across common radiology cases and imaging modalities.',
        points: ['Learning product, not a clinical decision system', 'Case-based practice with feedback at each step'],
        visual: {
          kind: 'cards', heading: 'At a glance', items: [
            { label: 'MODALITIES', title: 'X-ray · CT · MRI', detail: 'Six body domains in the internal evaluation' },
            { label: 'CORE LOOP', title: 'Four steps', detail: 'A structured path from finding to conclusion' },
            { label: 'PRODUCT', title: 'Practice + exam', detail: 'Solo learning, uploaded cases and discussion' },
          ],
        },
      },
      {
        section: 'Learning design',
        title: 'Make the reasoning visible',
        lead: 'A learner commits to observations and reasoning before seeing the answer key, helping expose where their interpretation changes.',
        body: 'The practice state machine advances only when the current step meets its scoring gate. Feedback can identify missing findings and offer a Socratic hint rather than immediately revealing the conclusion.',
        visual: {
          kind: 'flow', heading: 'The four-step case', items: [
            { label: '01 · DESCRIBE', title: 'Observe', detail: 'Record location, size, density and relevant signs.' },
            { label: '02 · REASONING', title: 'Interpret', detail: 'Connect the image findings to clinical context.' },
            { label: '03 · DDx', title: 'Compare', detail: 'Rank differential diagnoses and explain exclusions.' },
            { label: '04 · CONCLUSION', title: 'Commit', detail: 'State a conclusion, confidence and next step.' },
          ],
        },
      },
      {
        section: 'Product experience',
        title: 'One case model, several ways to learn',
        lead: 'SARa supports more than a chat exchange. The same case and session structure powers practice, exams, uploads and peer-style debate.',
        points: ['Case library filters by modality, difficulty and tags', 'Uploaded images can become new practice cases', 'Exam mode withholds hints until submission', 'Swap mode supports challenge and discussion'],
        visual: {
          kind: 'cards', heading: 'Learning modes', items: [
            { label: 'PRACTICE', title: 'Guided diagnosis', detail: 'Step scoring, feedback and answer review' },
            { label: 'UPLOAD', title: 'Bring a case', detail: 'Create a practice flow from an uploaded image' },
            { label: 'ASSESS', title: 'Exam mode', detail: 'Timed case sessions and a final score' },
            { label: 'DISCUSS', title: 'Swap / debate', detail: 'Defend or revise an interpretation' },
          ],
        },
      },
      {
        section: 'Technical deep dive · Session engine',
        title: 'Treat each answer as a state transition',
        lead: 'A practice session advances through a controlled state machine instead of letting the model decide what happens next.',
        body: 'The learner submits one structured response for the active step. The answer-check agent evaluates it against that step’s rubric; the backend either returns focused feedback for a retry or commits the next state.',
        points: ['Persist the active step and prior answers in the session', 'Apply the score gate before moving forward', 'Reveal the answer key after completion, not during the attempt'],
        visual: {
          kind: 'flow', heading: 'Session transition', items: [
            { label: 'CREATE', title: 'Open case session', detail: 'Resolve case, modality and practice mode' },
            { label: 'SUBMIT', title: 'Store step answer', detail: 'Bind response to the active stage and session' },
            { label: 'CHECK', title: 'Evaluate against rubric', detail: 'Return score, missing points and a focused hint' },
            { label: 'COMMIT', title: 'Retry or advance', detail: 'Persist new state; complete after the final step' },
          ],
        },
      },
      {
        section: 'Technical deep dive · Application architecture',
        title: 'Keep the case flow explicit from UI to AI',
        lead: 'The backend owns session state and workflow transitions; model responses are bounded by the step the learner is answering.',
        body: 'This separation makes the product easier to inspect: the interface gathers structured answers, the API controls the case session, and the agent layer handles focused tasks.',
        visual: {
          kind: 'flow', heading: 'Application architecture', items: [
            { label: '01 · CLIENT', title: 'React 18 + Vite', detail: 'Case library, practice, exam and upload interfaces' },
            { label: '02 · API', title: 'Django REST Framework', detail: 'Auth, cases, sessions, exams, swap and upload services' },
            { label: '03 · AGENTS', title: 'Socratic · Answer check · Image analysis', detail: 'Separate prompts and roles for coaching, scoring and reference findings' },
            { label: '04 · DATA', title: 'Supabase + PostgreSQL', detail: 'JWT authentication, case data and image storage' },
          ],
          note: 'Langfuse traces agent interactions; the services run in Docker on Railway.',
        },
      },
      {
        section: 'Technical deep dive · Agent boundaries',
        title: 'Give each agent one bounded responsibility',
        lead: 'Coaching, answer evaluation and image interpretation are separate jobs with different inputs and outputs.',
        body: 'The Socratic agent guides without giving away the answer; the answer-check agent scores against a step rubric; the image-analysis service creates reference findings for a case. The session service remains the control plane that decides which job runs and whether the learner can advance.',
        points: ['Keep the answer-check response structured for score gates', 'Keep image analysis asynchronous so it does not block session start', 'Trace agent inputs, outputs and failures through observability'],
        visual: {
          kind: 'flow', heading: 'Request routing', items: [
            { label: 'LEARNER ANSWER', title: 'Sessions API', detail: 'Validate user, case and active step' },
            { label: 'COACH', title: 'Socratic agent', detail: 'Return a question or hint when the learner needs guidance' },
            { label: 'ASSESS', title: 'Answer-check agent', detail: 'Return rubric-aligned score and missing criteria' },
            { label: 'REFERENCE', title: 'Image-analysis agent', detail: 'Prepare findings for answer review, not an automatic diagnosis' },
          ],
          note: 'The server-side session state—not the model response—owns the final transition.',
        },
      },
      {
        section: 'Technical deep dive · Image pipeline',
        title: 'Treat uploaded studies as protected case data',
        lead: 'An uploaded image enters the same case-based learning system through an authenticated API path, then becomes a reusable case rather than a one-off chat attachment.',
        body: 'The client sends the upload with a Supabase JWT. Django REST Framework validates the request, stores the image in Supabase Storage and links the generated case metadata in PostgreSQL; the resulting case can then open a standard practice session.',
        points: ['Keep binary image storage separate from relational case and session records', 'Protect upload and case-management endpoints with JWT authentication', 'Preserve the original image and generated reference findings for answer review'],
        visual: {
          kind: 'flow', heading: 'Upload-to-practice path', items: [
            { label: '01 · AUTHENTICATE', title: 'Supabase JWT', detail: 'Identify the learner before accepting a protected upload' },
            { label: '02 · RECEIVE', title: 'Django REST API', detail: 'Validate the upload and create the uploaded-case record' },
            { label: '03 · STORE', title: 'Storage + PostgreSQL', detail: 'Keep image bytes in object storage and case metadata in relational tables' },
            { label: '04 · LEARN', title: 'Practice session', detail: 'Open the generated case in the existing step-based workflow' },
          ],
        },
      },
      {
        section: 'Evaluation',
        title: 'Early results set a demanding safety baseline',
        lead: 'The internal review covers 22 cases from six body domains, three imaging modalities and six STAT emergencies.',
        body: 'Top-1 diagnosis accuracy was 27.3% for GPT-5.4-mini and 5.0% for MedGemma-1.5-4B. Average hallucinations per case were 4.0 and 4.7 respectively.',
        points: ['GPT flagged 5/6 STAT cases, but only 1/6 had the correct extracted finding', 'Both engines missed the evaluated neuro-hemorrhagic STAT findings', 'MedGemma’s row-level STAT count is 0/6; its aggregate figure remains unresolved'],
        visual: {
          kind: 'cards', heading: 'Top-1 accuracy · 22 cases', items: [
            { label: 'GPT-5.4-MINI', title: '27.3%', detail: '6 correct primary diagnoses' },
            { label: 'MEDGEMMA-1.5-4B', title: '5.0%', detail: '1 correct among 20 evaluated cases' },
            { label: 'SAFETY SIGNAL', title: 'Neuro CT', detail: 'False-negative findings require radiologist review' },
          ],
          note: 'The current results are not sufficient for unsupervised clinical use. Emergency flagging and extracted findings must be evaluated separately.',
        },
      },
      {
        section: 'Next iteration',
        title: 'Improve by modality, then expand collaboration',
        lead: 'The next product work should reduce model error before adding more ways for people to rely on the output.',
        points: ['Separate workflows and rubrics for X-ray, CT and MRI', 'Evaluate specialist models and preserve emergency recall as a release gate', 'Add image localization only after the learner has described the case', 'Build a moderated learning forum and collaborative case rooms'],
        visual: {
          kind: 'flow', heading: 'A safety-led sequence', items: [
            { label: '01', title: 'Specialize the pipeline', detail: 'Use modality-specific steps and evaluation.' },
            { label: '02', title: 'Validate model changes', detail: 'Compare accuracy, hallucinations and STAT recall before release.' },
            { label: '03', title: 'Add explainability', detail: 'Show candidate regions after independent learner reasoning.' },
            { label: '04', title: 'Enable shared learning', detail: 'Introduce discussion and co-diagnosis features.' },
          ],
        },
      },
    ],
  },
  snakenet: {
    eyebrow: 'Computer vision · Object detection',
    lead: 'A custom multi-scale detector for finding snakes in natural images and separating them from non-snake examples.',
    slides: [
      {
        section: 'Project overview',
        title: 'Detect the animal, not just the background',
        lead: 'SnakeNet is a PyTorch object detector built around a focused two-class task: snake versus non-snake.',
        body: 'The design combines a custom residual backbone with feature fusion, attention and multi-scale prediction heads.',
        visual: {
          kind: 'cards', heading: 'Test-set snapshot', items: [
            { label: 'OVERALL F1', title: '94.36%', detail: 'Macro average across snake and non-snake' },
            { label: 'MAP@50', title: '81.11%', detail: 'Held-out evaluation set' },
            { label: 'TASK', title: '2 classes', detail: 'Snake · non-snake' },
          ],
        },
      },
      {
        section: 'Technical deep dive · Feature pyramid',
        title: 'Build a feature pyramid for different object scales',
        lead: 'Five backbone stages progressively reduce the image while increasing channel depth, then expose three maps to the detector.',
        body: 'For a 640 × 640 input, the backbone emits P3 (80 × 80 × 128), P4 (40 × 40 × 256) and P5 (20 × 20 × 512). The FPN projects each level to 256 channels and fuses high-level context with finer spatial detail.',
        visual: {
          kind: 'flow', heading: 'Feature path', items: [
            { label: 'INPUT', title: '640 × 640 image', detail: 'RGB image into the convolutional backbone' },
            { label: 'BACKBONE', title: '32 → 64 → 128 → 256 → 512', detail: 'Residual stages build progressively deeper features' },
            { label: 'FPN', title: 'P3 · P4 · P5', detail: 'Top-down fusion at 80², 40² and 20² resolution' },
            { label: 'HEADS', title: 'Three detection scales', detail: 'One prediction head per fused feature map' },
          ],
        },
      },
      {
        section: 'Technical deep dive · Multi-scale refinement',
        title: 'Give each scale local detail and broad context',
        lead: 'The same refinement path is applied to P3, P4 and P5 before box, objectness and class predictions are produced.',
        body: 'SnakeAwareModule combines dilation rates 1, 2 and 4 with an identity branch. CBAM applies channel and spatial attention, while ASPP mixes dilation rates 1, 6, 12 and 18 with a global pooled feature.',
        visual: {
          kind: 'flow', heading: 'Per-scale refinement', items: [
            { label: '01', title: 'Snake-aware block', detail: 'Parallel receptive fields at dilation 1, 2 and 4' },
            { label: '02', title: 'CBAM', detail: 'Reweight useful channels and image regions' },
            { label: '03', title: 'ASPP', detail: 'Combine local, dilated and global context' },
            { label: '04', title: 'Detection head', detail: 'Shared convolution followed by box, objectness and class outputs' },
          ],
        },
      },
      {
        section: 'Technical deep dive · Prediction head',
        title: 'Separate box geometry from class confidence',
        lead: 'Each pyramid level has its own detection head, so the model can localize small and large instances at their native feature resolution.',
        body: 'A shared two-layer Conv-BN-SiLU block feeds three 1 × 1 projections: four box coordinates, one objectness score and class logits. The same head contract is applied independently at P3, P4 and P5.',
        points: ['P3 retains the finest spatial grid for small objects', 'P5 carries the broadest receptive field for larger context', 'Post-processing applies confidence filtering and non-maximum suppression'],
        visual: {
          kind: 'flow', heading: 'Per-level outputs', items: [
            { label: 'FEATURE', title: 'F3 · F4 · F5', detail: 'Refined 256-channel feature maps' },
            { label: 'SHARED BLOCK', title: '2 × Conv-BN-SiLU', detail: 'Two 3 × 3 feature-mixing layers' },
            { label: 'BOX', title: '4 channels', detail: 'Predicted bounding-box coordinates' },
            { label: 'SCORES', title: 'Objectness + class', detail: 'One objectness channel and class logits' },
          ],
        },
      },
      {
        section: 'Evaluation',
        title: 'Strong snake recall, weaker non-snake separation',
        lead: 'The overall score hides a meaningful class gap: the detector is more reliable on snakes than on the negative class.',
        visual: {
          kind: 'bars', heading: 'Per-class metrics', items: [
            { label: 'SNAKE · PRECISION', title: '90.21%', amount: 90.21, detail: 'Recall 97.88% · F1 93.89% · AP@50 94.61%' },
            { label: 'NON-SNAKE · PRECISION', title: '99.67%', amount: 99.67, detail: 'Recall 91.19% · F1 95.24% · AP@50 67.60%' },
          ],
          note: 'AP@50 differs substantially by class; non-snake localization is the clearest area to improve.',
        },
      },
      {
        section: 'Error analysis',
        title: 'False alarms dominate the remaining errors',
        lead: 'The held-out predictions contain 29 non-snake images classified as snake and one snake image classified as non-snake.',
        body: 'This pattern points to a precision trade-off: lower the cost of false alarms without eroding the model’s high snake recall.',
        visual: {
          kind: 'cards', heading: 'Held-out error split', items: [
            { label: 'FALSE POSITIVES', title: '29', detail: 'Non-snake → snake · average snake confidence 0.772' },
            { label: 'FALSE NEGATIVE', title: '1', detail: 'Snake → non-snake · average snake confidence 0.589' },
            { label: 'THRESHOLDS', title: '0.70', detail: 'Object threshold; NMS IoU 0.01; match IoU 0.10' },
          ],
          note: 'The configured matching IoU is 0.10. Align this protocol before comparing the mAP@50 value with other evaluations.',
        },
      },
      {
        section: 'Engineering takeaway',
        title: 'Tune the negative class without losing recall',
        lead: 'The next experiments should be selected from the error profile, not by adding more modules to an already complex architecture.',
        points: ['Inspect the 29 false-positive examples by background and visual pattern', 'Compare confidence thresholds against precision–recall trade-offs', 'Re-evaluate AP with a documented, benchmark-aligned matching protocol'],
        visual: {
          kind: 'cards', heading: 'Next experiments', items: [
            { label: 'DATA', title: 'Hard negatives', detail: 'Add visually similar foliage, branches and non-snake shapes' },
            { label: 'DECISION', title: 'Threshold sweep', detail: 'Choose a point from a held-out precision–recall curve' },
            { label: 'REPORTING', title: 'Protocol clarity', detail: 'Publish class counts and IoU settings beside each metric' },
          ],
        },
      },
    ],
  },
  dede: {
    eyebrow: 'NLP · Applied research',
    lead: 'A two-stage language and metadata pipeline studying patterns in Reddit posts, with dataset validity treated as part of the modeling problem.',
    slides: [
      {
        section: 'Project overview',
        title: 'Model the text; question the label',
        lead: 'DeDe explores depression-related language in Reddit data, but the target itself is shaped by which community a post came from.',
        body: 'The central engineering decision is therefore to prevent subreddit identity from becoming a shortcut and to report the task as dataset-specific language classification.',
        visual: {
          kind: 'cards', heading: 'Dataset at a glance', items: [
            { label: 'CORPUS', title: '2.47M posts', detail: 'Eight source fields including text, time and engagement' },
            { label: 'LARGEST SOURCE', title: '79.2%', detail: '1.96M posts from r/teenagers' },
            { label: 'LABEL LINK', title: '0.71 bits', detail: 'Mutual information between subreddit and label' },
          ],
        },
      },
      {
        section: 'Problem framing',
        title: 'The dataset can teach the wrong lesson',
        lead: 'Labels are strongly associated with subreddit names, and five communities have near-deterministic label assignments.',
        body: 'A model could score well by learning community identity or writing conventions instead of patterns related to a person’s mental health. In this dataset, the task is closer to recognizing “depression-style subreddit posts” than detecting depression.',
        visual: {
          kind: 'cards', heading: 'Signals observed in EDA', items: [
            { label: 'SUBREDDIT → LABEL', title: '0.71 bits', detail: 'Nearly as much information as the label entropy' },
            { label: 'COMMUNITY SHORTCUT', title: '5 groups', detail: 'Near-deterministic label mapping' },
            { label: 'TEXT SIGNAL', title: '4.3× lift', detail: 'Mental-health keywords: 84.8% vs 19.9%' },
          ],
          note: 'Text contains signal, but the collection process still limits what a positive or negative label means.',
        },
      },
      {
        section: 'Technical deep dive · Parameter-efficient model',
        title: 'Adapt the language model with a small trainable surface',
        lead: 'Stage 1 uses MentalRoBERTa for contextual text features, with LoRA adapters in attention query/value projections and a task-specific classification head.',
        body: 'The adapter configuration uses rank 16, alpha 32 and dropout 0.1. The backbone stays mostly frozen; about 590K adapter parameters and a 3M-parameter head train, roughly 3.5M parameters total.',
        points: ['Maximum sequence length: 512 tokens', 'Text cleanup replaces subreddit mentions with [SUB]', 'The model emits p_text for the second-stage stack'],
        visual: {
          kind: 'flow', heading: 'Two-stage pipeline', items: [
            { label: 'TEXT', title: 'Title + body', detail: 'Clean URLs and user handles; replace subreddit mentions with [SUB]' },
            { label: 'STAGE 1', title: 'MentalRoBERTa + LoRA', detail: 'Produce p_text from contextual representations' },
            { label: 'FEATURES', title: 'Post-level metadata', detail: 'Engagement, timing and psycholinguistic markers' },
            { label: 'STAGE 2', title: 'LightGBM', detail: 'Combine text score with eligible post-level features' },
          ],
        },
      },
      {
        section: 'Technical deep dive · Feature engineering',
        title: 'Build metadata from one post at a time',
        lead: 'The second stage combines p_text with features that can be computed from the post itself, without community-level aggregates.',
        body: 'Numerical features include log-scaled votes and comments, comments-per-upvote, title/body length and their ratio. Text-derived features include first-person and negative-word counts, punctuation, capitalization, and normalized rates.',
        points: ['Normalize counts by word count to separate style from length', 'Use missing-title/body flags rather than silently dropping sparse text', 'Exclude subreddit percentiles because they leak group identity'],
        visual: {
          kind: 'cards', heading: 'Stage 2 feature groups', items: [
            { label: 'ENGAGEMENT', title: 'log1p(votes)', detail: 'Votes, comment count and comments-per-upvote' },
            { label: 'STRUCTURE', title: 'Length + ratios', detail: 'Body length, title length and body/title ratio' },
            { label: 'LANGUAGE', title: 'Style markers', detail: 'First-person, negative words, punctuation and casing' },
            { label: 'STACK INPUT', title: 'p_text', detail: 'Out-of-fold prediction from the text model' },
          ],
        },
      },
      {
        section: 'Technical deep dive · Temporal validation',
        title: 'Remove shortcuts before measuring generalization',
        lead: 'Subreddit is dropped after deriving the dataset label; features that require knowing the subreddit are excluded as well.',
        body: 'Year is excluded as a model feature because it can proxy shifting community composition and would be unseen at test time. Every feature must be computable from one post without community-level statistics.',
        visual: {
          kind: 'flow', heading: 'Data split by time', items: [
            { label: 'TRAIN · ≤ 2020', title: '1,815,216 posts', detail: 'Fit text and metadata models' },
            { label: 'VALIDATION · 2021', title: '442,119 posts', detail: 'Select settings and decision threshold' },
            { label: 'TEST · 2022', title: '212,682 posts', detail: 'Estimate performance on a later period' },
          ],
          note: 'A three-fold out-of-fold procedure is used to create training predictions for the stacked model.',
        },
      },
      {
        section: 'Technical deep dive · OOF stacking',
        title: 'Train the second stage on honest text predictions',
        lead: 'If Stage 1 predicts its own training rows, LightGBM can learn an unrealistically clean text score and fail when the text model sees new posts.',
        body: 'Three-fold out-of-fold predictions address this: each training post receives p_text from a model that did not train on that post. A final text model then produces validation and test scores for the meta-model.',
        points: ['Keep train, validation and test predictions disjoint', 'Undersample negatives only within training folds; keep validation/test prevalence intact', 'Use a fixed seed and log the split and feature set for reproducibility'],
        visual: {
          kind: 'flow', heading: 'Leakage-aware stack', items: [
            { label: 'TRAIN FOLD A', title: 'Fit text model on B + C', detail: 'Predict p_text for held-out fold A' },
            { label: 'REPEAT', title: 'Rotate held-out fold', detail: 'Assemble out-of-fold p_text for all training rows' },
            { label: 'META MODEL', title: 'Fit LightGBM', detail: 'Train on OOF p_text plus post-level features' },
            { label: 'FINAL CHECK', title: 'Predict 2021 / 2022', detail: 'Use later periods for validation and final testing' },
          ],
        },
      },
      {
        section: 'Technical deep dive · Training strategy',
        title: 'Fit long posts within a two-GPU memory budget',
        lead: 'A 512-token context captures substantially more of each post, but makes padding and per-device memory part of the model design.',
        body: 'The training setup targets two 16 GB T4 GPUs with per-device batches of 8 and gradient accumulation of 4, giving an effective batch of 64. Dynamic padding and length-aware batching reduce wasted tokens; mixed precision and gradient checkpointing control memory use.',
        points: ['Keep the 512-token context to cover about 96.6% of posts', 'Use effective batch size 64 across both devices', 'Apply negative undersampling only to training folds; preserve validation and test prevalence'],
        visual: {
          kind: 'cards', heading: 'Compute and data controls', items: [
            { label: 'CONTEXT', title: '512 tokens', detail: 'Head-tail truncation only for the longest posts' },
            { label: 'BATCH', title: '8 × 2 × 4 = 64', detail: 'Per-GPU batch × GPUs × accumulation steps' },
            { label: 'MEMORY', title: 'fp16 + checkpointing', detail: 'Trade recomputation for lower activation memory' },
            { label: 'IMBALANCE', title: 'Train folds only', detail: 'Do not alter held-out class prevalence' },
          ],
        },
      },
      {
        section: 'Evaluation design',
        title: 'Measure imbalance, time drift and community effects',
        lead: 'A single accuracy figure would hide the main risks, so the evaluation emphasizes class balance and subgroup behavior.',
        points: ['Primary metric: macro F1', 'Also report ROC-AUC, PR-AUC and threshold-specific recall/precision', 'Review per-subreddit scores diagnostically, without using subreddit as an input'],
        visual: {
          kind: 'cards', heading: 'What the evaluation should answer', items: [
            { label: 'GENERALIZATION', title: 'Future period', detail: 'Does performance hold on the 2022 test split?' },
            { label: 'SUBGROUPS', title: 'Per-community', detail: 'Does one community dominate the aggregate score?' },
            { label: 'CALIBRATION', title: 'Probability quality', detail: 'Does the score represent a calibrated probability?' },
          ],
        },
      },
      {
        section: 'Result and limits',
        title: 'A more honest research target',
        lead: 'The project’s technical result is a leakage-aware research pipeline and a narrower, defensible interpretation of its target.',
        body: 'A final benchmark has not been validated for this dataset. The findings support research into dataset-specific language patterns; they do not validate a depression screening or diagnosis system.',
        points: ['Keep the subreddit-blind design', 'Use future-period and cross-community diagnostics', 'Do not make person-level clinical claims'],
        visual: {
          kind: 'cards', heading: 'Interpretation', items: [
            { label: 'SUPPORTED', title: 'Dataset classification', detail: 'Analyze patterns under the dataset’s labeling process' },
            { label: 'NOT ESTABLISHED', title: 'Clinical detection', detail: 'No verified benchmark for real-world depression detection' },
          ],
        },
      },
    ],
  },
  bunik: {
    eyebrow: 'Admissions platform · Data product',
    lead: 'A student-facing platform for finding, comparing and evaluating university admissions options across Hanoi.',
    slides: [
      {
        section: 'Project overview',
        title: 'Turn scattered admissions data into a decision tool',
        lead: 'Bunik brings university, major, admission method and cut-off score information into one searchable experience.',
        body: 'The product is built for students exploring options, with parents and teachers as additional users who need a quick, comparable view of the choices.',
        visual: {
          kind: 'cards', heading: 'Decision context', items: [
            { label: 'GEOGRAPHY', title: 'Hanoi', detail: 'Universities in the city and nearby region' },
            { label: 'HISTORY', title: '2023–2025', detail: 'Three admissions cycles of cut-off scores' },
            { label: 'COMPARISON', title: 'Up to 5 majors', detail: 'Review options side by side' },
          ],
        },
      },
      {
        section: 'Problem and users',
        title: 'Start from the question a student actually has',
        lead: 'Admissions facts are spread across school sites, government pages and social channels; checking them one by one makes comparisons slow and easy to miss.',
        body: 'Bunik focuses on a practical decision: which schools and majors are realistic options, and how have their entry scores changed over recent years?',
        visual: {
          kind: 'cards', heading: 'Primary audiences', items: [
            { label: 'STUDENT', title: 'Explore options', detail: 'Search by school, major, code or score range' },
            { label: 'PARENT', title: 'Compare evidence', detail: 'Review history, quotas and admission methods' },
            { label: 'COUNSELOR', title: 'Guide a decision', detail: 'Use a consistent view across institutions' },
          ],
        },
      },
      {
        section: 'Product experience',
        title: 'Two paths lead from discovery to comparison',
        lead: 'Search works for people who already know what they want; filters and ranking help people who are still exploring.',
        visual: {
          kind: 'flow', heading: 'Student journey', items: [
            { label: 'KNOWN TARGET', title: 'Search school or major', detail: 'Use a name, keyword or major code' },
            { label: 'OPEN EXPLORATION', title: 'Filter and sort', detail: 'Narrow by year, method and score' },
            { label: 'DETAIL', title: 'Inspect score history', detail: 'See annual scores and quota by method' },
            { label: 'DECISION', title: 'Compare up to five majors', detail: 'Read options side by side before shortlisting' },
          ],
        },
      },
      {
        section: 'Technical deep dive · Application path',
        title: 'Turn filter state into traceable admissions queries',
        lead: 'The application layer connects the search interface to structured university and yearly score data, then returns records ready for lists, charts and comparison.',
        body: 'Python and Django handle application behavior; PostgreSQL stores the linked admissions entities. The same query dimensions—major, school, admission method and year—carry through list, detail and comparison views.',
        visual: {
          kind: 'flow', heading: 'Request and response path', items: [
            { label: '01 · INPUT', title: 'Search + filters', detail: 'Keyword/code, method, year and score range' },
            { label: '02 · APPLICATION', title: 'Django query layer', detail: 'Apply filter, sort and detail-page rules' },
            { label: '03 · STORAGE', title: 'PostgreSQL relations', detail: 'Resolve school, major, method and score records' },
            { label: '04 · PRESENTATION', title: 'Table · trend · comparison', detail: 'Return comparable values with year and method context' },
          ],
        },
      },
      {
        section: 'Technical deep dive · Relational model',
        title: 'Separate stable entities from yearly admissions facts',
        lead: 'The schema keeps school and major identity stable while allowing each admission score to vary by method and year.',
        body: 'The five core entities are universities, majors, admission methods, admission scores and university reviews. A score record links a major and method to a year, cut-off score and quota.',
        points: ['University → majors keeps institution metadata out of score rows', 'Admission score stores year, method, score, quota and notes', 'Reviews remain separate from the curated social-score input'],
        visual: {
          kind: 'flow', heading: 'Core relational links', items: [
            { label: '1 : N', title: 'University → Major', detail: 'Institution identity, location and website' },
            { label: 'CATALOG', title: 'Admission method', detail: 'THPT, transcript, aptitude and combined routes' },
            { label: 'FACT TABLE', title: 'Admission score', detail: 'Major + method + year + score + quota' },
            { label: 'FEEDBACK', title: 'University review', detail: 'Rating, comment, approval and duplicate-vote control' },
          ],
        },
      },
      {
        section: 'Technical deep dive · Ranking model',
        title: 'Keep the composite score decomposable',
        lead: 'The final ranking is a weighted sum over three normalized components, so the user can see why one institution ranks above another.',
        body: 'All inputs are converted to a 0–10 scale first. The THPT component uses the latest-year average across a university’s majors; the rating component maps a 1–5 average to 0–10.',
        visual: {
          kind: 'bars', heading: 'Ranking score · normalized to 10', items: [
            { label: 'RECENT THPT CUT-OFF AVERAGE', title: '60%', amount: 60, detail: 'Largest component; average across majors' },
            { label: 'SOCIAL SCORE', title: '30%', amount: 30, detail: 'Maintained as an explicit 0–10 value' },
            { label: 'USER RATING', title: '10%', amount: 10, detail: 'Average stars × 2 after review moderation' },
          ],
          note: 'Render the normalized component values beside the final ranking score to make the calculation auditable.',
        },
      },
      {
        section: 'Technical deep dive · Roles and operations',
        title: 'Separate public discovery from content maintenance',
        lead: 'Guests can explore the admissions dataset without an account; administrators maintain changing scores and moderate user-submitted feedback.',
        points: ['Guest: search, filter, compare, rank and submit a review', 'Admin: CRUD schools, majors and yearly scores; update social scores; approve reviews', 'Anonymous reviews use lightweight verification to limit duplicate votes', 'Personal score profiles and admission estimates remain a later extension'],
        visual: {
          kind: 'cards', heading: 'Access boundaries', items: [
            { label: 'PUBLIC', title: 'Guest access', detail: 'Read and compare admissions information' },
            { label: 'CONTENT', title: 'Admin workspace', detail: 'Maintain source data and moderate reviews' },
            { label: 'FUTURE', title: 'User profile', detail: 'Saved scores and personalized estimates' },
          ],
        },
      },
      {
        section: 'Outcome',
        title: 'A complete path from search to shortlist',
        lead: 'Bunik brings the main admissions decision loop together: discover a school or major, inspect its history, compare alternatives and understand the ranking.',
        points: ['Seven user-facing views support discovery, detail, ranking and comparison', 'An admin workspace keeps university, major, score and review data maintainable', 'Personal admission estimates are a future extension, not part of the current core'],
        visual: {
          kind: 'cards', heading: 'Product surface', items: [
            { label: 'DISCOVER', title: 'Search + filters', detail: 'Schools, majors, methods and years' },
            { label: 'UNDERSTAND', title: 'History + ranking', detail: 'Score trends and visible score components' },
            { label: 'DECIDE', title: 'Compare', detail: 'A side-by-side shortlist of up to five majors' },
          ],
        },
      },
    ],
  },
};
