'use strict';
const samples = {
  "study": {
    "name": "StudyCircle",
    "idea": "A campus app that matches students taking the same courses so they can find a study partner and agree on a time to meet.",
    "score": 72,
    "scoreBreakdown": {
      "marketSize": 70,
      "feasibility": 86,
      "differentiation": 59,
      "monetization": 60,
      "timing": 85
    },
    "problem": "Students have to search scattered group chats for people studying the same material. Matching by course, topic and availability makes it easier to arrange a study session.",
    "targetAudience": "Start with first-year students in large introductory courses. Peer tutors and class representatives can recruit the first groups.",
    "marketOpportunity": "Pilot in two busy courses before expanding. Measure how many matches turn into a study session and how many students return the next week.",
    "competitors": "Class group chats already have an audience. Differentiate by matching students who need help with the same topic at an overlapping time.",
    "risks": "1) Empty listings: Start in a small cohort so students see matches immediately. 2) Privacy: Let students choose what they share and avoid publishing personal timetables. 3) Drop-off: Ask users to confirm a session before marking a match complete.",
    "revenueModel": "Keep the first pilot free. Explore selling tools to campus tutoring programs only after students show repeat use.",
    "mvpRoadmap": "Phase 1: Add course, topic and availability. Phase 2: Pilot with two classes and track completed sessions. Phase 3: Add group sessions if students use the matching flow repeatedly."
  },
  "cloud": {
    "name": "CloudOptima",
    "idea": "A read-only cloud audit dashboard that flags idle AWS resources and helps small engineering teams review potential savings before taking action.",
    "score": 77,
    "scoreBreakdown": {
      "marketSize": 82,
      "feasibility": 75,
      "differentiation": 65,
      "monetization": 81,
      "timing": 82
    },
    "problem": "Small teams may miss resources that are still billed after a project ends. A review queue gives them the evidence and an owner before they make changes.",
    "targetAudience": "Start with engineering leads at small SaaS companies that use AWS but do not have dedicated cloud-cost staff.",
    "marketOpportunity": "Test whether teams act on the recommendations. Measure accepted findings and confirmed savings rather than assuming every flagged resource can be removed.",
    "competitors": "AWS Cost Explorer and Trusted Advisor already surface cost signals. A narrower product could focus on assignment, review and tracking the result of each recommendation.",
    "risks": "1) False positives: Show evidence and never stop resources automatically. 2) Access concerns: Use read-only permissions. 3) Overlap with native tools: Interview teams that still review cost findings in spreadsheets.",
    "revenueModel": "Test a monthly team plan after pilots demonstrate repeat use and measurable savings. Offer a limited free report so teams can evaluate signal quality.",
    "mvpRoadmap": "Phase 1: Review one AWS account for a single resource type. Phase 2: Introduce an owner and a reason for each finding. Phase 3: Add recurring reports after teams adopt the review process."
  }
};
const buttons = [...document.querySelectorAll('[data-sample]')];
const prompt = document.querySelector('#ideaText');
const section = document.querySelector('#resultsSection');
const title = document.querySelector('#resultTitle');
const score = document.querySelector('#scoreSummary');
let selected = 'study';
function selectSample(id) {
  if (!Object.hasOwn(samples, id)) return;
  selected = id;
  buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.sample === id)));
  prompt.textContent = samples[id].idea;
  section.classList.add('hidden');
}
buttons.forEach(button => button.addEventListener('click', () => selectSample(button.dataset.sample)));
document.querySelector('#showSample').addEventListener('click', () => {
  const sample = samples[selected];
  title.textContent = sample.name + ' · Sample analysis';
  score.textContent = sample.score + ' / 100 overall';
  renderResults(sample);
  title.focus({ preventScroll: true });
});
selectSample(selected);
