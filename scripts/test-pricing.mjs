import assert from 'node:assert/strict';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
import { pricingPlans, pricingFaqs, pricingTerms } from '../src/app/components/pricingData.ts';

const expected = {
  budget: [99, 79, 50, 5, 0],
  starter: [280, 224, 100, 10, 100],
  professional: [380, 304, 200, 50, 100],
  enterprise: [0, 0, 500, 100, null],
};
for (const plan of pricingPlans) {
  assert.deepEqual([plan.price.monthly, plan.price.annual, plan.maxUsers, plan.storageGB, plan.miraUnitsPerUser], expected[plan.id]);
  assert(plan.features.some(feature => feature.name.includes(`${plan.storageGB} GB shared company storage`) && feature.included));
  assert(plan.features.some(feature => feature.name === (plan.id === 'enterprise' ? '500+ users' : `Up to ${plan.maxUsers} users`) && feature.included));
  if (plan.miraUnitsPerUser) assert(plan.features.some(feature => feature.name === `MIRA: ${plan.miraUnitsPerUser} units/user/month` && feature.included));
}
assert(pricingPlans[0].features.some(feature => feature.name === 'Team chat' && feature.included));
assert(pricingPlans[0].features.some(feature => feature.name === 'Projects & task coordination' && feature.included));
assert(pricingPlans[0].features.some(feature => feature.name === 'Expense management' && feature.included));
assert(pricingPlans[3].features.some(feature => feature.name === 'MIRA allocation agreed in your quote'));
assert(!pricingPlans[3].features.some(feature => feature.name === 'Up to 500 users'));
assert(pricingTerms.includes('not a raw model token'));
assert(pricingFaqs.some(faq => faq.question.includes('reach a limit')));
assert(!pricingFaqs.some(faq => /are pro-rated/.test(faq.answer)));

// Optional cross-repository contract check against the actual application.
// TSX_TSCONFIG_PATH=/path/to/Talio/jsconfig.json TALIO_APP_ROOT=/path/to/Talio node --import tsx scripts/test-pricing.mjs
if (process.env.TALIO_APP_ROOT) {
  const { PLAN_TEMPLATES, getFeaturesForPlan } = await import(pathToFileURL(resolve(process.env.TALIO_APP_ROOT, 'lib/planFeatures.js')).href);
  const claims = [
    [/GPS attendance|GPS & geofencing/, ['gpsAttendance']],
    [/GPS & geofencing|Geofencing & productivity/, ['geofencing']],
    [/Team chat/, ['teamChat']], [/Projects & task/, ['projects']], [/Expense management/, ['expenses']],
    [/MIRA workflow support|MIRA:|MIRA allocation/, ['miraAI']],
    [/Mail & meetings/, ['mail', 'meetings']], [/Payroll & recruitment/, ['payroll', 'recruitment']],
    [/Shared whiteboard/, ['talioBoard']], [/Asset management/, ['assets']],
    [/Advanced operational reports/, ['advancedReports']], [/Goals & performance/, ['performance']],
    [/Custom integrations & API/, ['customIntegrations', 'apiAccess']],
    [/Custom domain & advanced controls/, ['customDomain', 'advancedControls']],
    [/Strategic AI/, ['strategicAI']], [/Priority support/, ['prioritySupport']],
  ];
  for (const plan of pricingPlans) {
    const source = PLAN_TEMPLATES[plan.id], flags = getFeaturesForPlan(plan.id);
    assert.equal(plan.price.monthly, source.price);
    if (source.annualPrice) assert.equal(plan.price.annual, source.annualPrice);
    assert.equal(plan.maxUsers, source.maxUsers);
    assert.equal(plan.storageGB, source.maxStorageGB);
    if (plan.id !== 'enterprise') assert.equal(plan.miraUnitsPerUser, source.miraTokensPerUser);
    for (const feature of plan.features) for (const [pattern, keys] of claims) {
      if (pattern.test(feature.name)) assert.equal(feature.included, keys.every(key => flags[key]), `${plan.name}: ${feature.name}`);
    }
  }
  console.log('Application plan parity passed.');
}
console.log('Pricing content, rates, caps and allowance checks passed.');
