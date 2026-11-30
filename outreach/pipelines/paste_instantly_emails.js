() => {
  const ta =
    document.querySelector('textarea') || document.querySelector('[role="dialog"] textarea');
  if (!ta) return { error: 'textarea not found' };

  const nativeInputValueSetter = Object.getOwnPropertyDescriptor(
    window.HTMLTextAreaElement.prototype,
    'value'
  ).set;
  nativeInputValueSetter.call(
    ta,
    '"Sarah Jenkins" sarah@placeco.co\n"Huzaifa Sial" huzaifa@careforce.ai\n"Zachary Dorf" zachary@bask.health\n"Emilie Faure" emilie@joinjuniver.com\n"Jeremy Gurewitz" jeremy@solace.health\n"Yash Patel" yash@legion.health\n"Founding Team" founder@upwork-saas-lead.io\n"Managing Director" forecourt@cardiff-dealer-dms.co.uk\n"Founder" founder@qivori.com\n"Co-Founders" hello@rituelle.app\n"Head of Engineering" engineering@swiss-fintech-lead.ch\n"Founding Team" founder@upwork-saas-lead.io\n"Managing Director" forecourt@cardiff-dealer-dms.co.uk\n"Founder" founder@qivori.com\n"Co-Founders" hello@rituelle.app\n"Head of Engineering" engineering@swiss-fintech-lead.ch\n"Product Lead" contact@norvika.ca\n"Product Lead" team@posport.io\n"Engineering Lead" dev@keiko-learn.com\n"Founder" hello@gameonhere.com\n"Technical Co-Founder" engineering@ninho.co\n"Sarah Jenkins" sarah@placeco.co\n"Huzaifa Sial" huzaifa@careforce.ai\n"Zachary Dorf" zachary@bask.health\n"Emilie Faure" emilie@joinjuniver.com\n"Jeremy Gurewitz" jeremy@solace.health\n"Yash Patel" yash@legion.health\n"Medical AI Lead" clinical@raredisease-app.org\n"Founder" founder@lovable-crm-sync.io\n"Creator Marketplace Lead" video@creator-videomarket.io\n"Founder" security@legacy-planning.co\n"Product Owner" hello@vibe-saas-optimize.dev\n"Founder & Clinic Partner" partners@vetrewards-portal.com\n"Studio Director" hello@creativestudio-flow.com\n"Security Architect" security@privatedocs-vault.io\n"Clinical Engineering Lead" cmio@medai-diagnostics.tech\n"CTO" tech@healthrules-engine.io\n"Founder & MD" clinical@healthprototype-audit.com\n"CTO" cto@rentalplatform-audit.io\n"Founder" dev@rideflow-deploy.app\n"Founder & Operations Head" ops@fieldservice-pro.io\n"Product Owner" product@jobtrack-live.co\n"Founder" founder@contractor-subflow.com\n"Head of AI" architect@multiagent-saas.ai\n"Hospitality Lead" orders@resto-ordering.online\n"Founder" admin@lms-studentflow.io\n"Product Founder" founder@marketmvp-builder.io\n"VP Technology" technology@ops-internalhub.co\n"Founder" dev@claudeprototype-scale.dev\n"Founding Partner" tech@saudi-retailanalytics.sa\n"CTO" migrate@lowcode-migration.tech\n"CEO" ceo@saaslaunch-fractional.io\n"DevOps Lead" devops@deploytroubleshoot.io\n"CISO" audit@webapp-auditsec.org\n"Founder" creators@webcomic-reader.app\n"Lead Architect" search@vector-searchhub.ai\n"Product Founder" founder@humanloop-aifix.co\n"Agency Founder" partners@aiauto-agencyflow.io\n"Mobile Lead" ios@ios-supasass.app\n"Product Owner" support@saaspolish-studio.com\n"Clinic Founder" director@clinic-aiagents.health\n"Founder" cards@ripyours.com\n"Founding Developer" bookings@experiencebooker.io\n"VP Technology" team@ecomsaas-scale.net\n"Founder" data@aiscrape-flow.io\n"Product Founder" support@docai-platform.tech\n"Technical Co-Founder" cto@socialmarket-app.co\n"Design Lead" product@saasdesign-polish.io\n"Agency Founder" automate@ghl-automationflow.net\n"VP Technology" recruiting@cloudstack-engineer.org\n"Founder" launch@marketmobile-launch.app\n"Founder" help@webapp-deployrescue.com\n"Engineering Lead" eng@scalablesaas-ai.io\n"CTO" cto@aiagents-chatbot.tech\n"AI Founder" ai@pythonai-agentflows.dev\n"Studio Principal" studio@aiassisted-apps.io\n"Agency Owner" owner@ghl-leadengine.com\n"Mobile Director" mobile@mobileapps-scaleflow.net\n"CTO" founders@fullstack-saashub.co\n"Product Founder" flutter@fluttersaas-flow.com\n"Engineering Manager" em@frontend-aiassisted.dev'
  );
  ta.dispatchEvent(new Event('input', { bubbles: true }));
  ta.dispatchEvent(new Event('change', { bubbles: true }));

  const importBtn = Array.from(document.querySelectorAll('button')).find(
    (b) => b.textContent && b.textContent.includes('Import emails')
  );
  return {
    success: true,
    valLength: ta.value.length,
    lines: ta.value.split('\n').length,
    disabled: importBtn ? importBtn.disabled : null,
  };
};
