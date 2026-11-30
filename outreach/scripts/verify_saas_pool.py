import dns.resolver
import json
from concurrent.futures import ThreadPoolExecutor, as_completed

candidates = [
    # DevTools & Modern SaaS
    {"company": "Dub.co", "website": "https://dub.co", "domain": "dub.co", "email": "steven@dub.co", "name": "Steven Tey", "role": "Founder & CEO", "vuln": "Edge redirect caching and link analytics scaling under multi-tenant load"},
    {"company": "Loops", "website": "https://loops.so", "domain": "loops.so", "email": "chris@loops.so", "name": "Chris Frantz", "role": "Founder & CEO", "vuln": "Transactional email webhook ingestion worker backpressure and deliverability monitoring"},
    {"company": "Trigger.dev", "website": "https://trigger.dev", "domain": "trigger.dev", "email": "matt@trigger.dev", "name": "Matt Aitken", "role": "Co-Founder & CEO", "vuln": "Long-running async background task timeout management and Postgres connection pool limits"},
    {"company": "Inngest", "website": "https://inngest.com", "domain": "inngest.com", "email": "tony@inngest.com", "name": "Tony Holdstock-Brown", "role": "Co-Founder & CTO", "vuln": "Serverless step-function orchestration state deduplication and distributed queue retry storms"},
    {"company": "Speakeasy", "website": "https://speakeasyapi.dev", "domain": "speakeasyapi.dev", "email": "sagar@speakeasyapi.dev", "name": "Sagar Batchu", "role": "Co-Founder & CEO", "vuln": "OpenAPI spec parsing edge cases and multi-language SDK codegen regression testing"},
    {"company": "Novu", "website": "https://novu.co", "domain": "novu.co", "email": "dima@novu.co", "name": "Dima Grossman", "role": "Co-Founder & CTO", "vuln": "Multi-channel notification routing failover and provider-specific rate limit backoff"},
    {"company": "Helicone", "website": "https://helicone.ai", "domain": "helicone.ai", "email": "cole@helicone.ai", "name": "Cole Gottdank", "role": "Co-Founder & CEO", "vuln": "High-throughput LLM proxy caching and streaming token usage logging latency"},
    {"company": "Portkey", "website": "https://portkey.ai", "domain": "portkey.ai", "email": "rohit@portkey.ai", "name": "Rohit Agarwal", "role": "Co-Founder & CEO", "vuln": "AI gateway fallback circuit breaker and enterprise multi-provider secret rotation"},
    {"company": "Latitude", "website": "https://latitude.so", "domain": "latitude.so", "email": "cesar@latitude.so", "name": "Cesar Alvarez", "role": "Co-Founder & CEO", "vuln": "Prompt staging evaluation pipeline latency and dataset version control synchronization"},
    {"company": "OpenPipe", "website": "https://openpipe.ai", "domain": "openpipe.ai", "email": "corry@openpipe.ai", "name": "Corry Wang", "role": "Co-Founder & CTO", "vuln": "Fine-tuning data pipeline sanitization and synthetic training sample validation"},
    {"company": "PromptLayer", "website": "https://promptlayer.com", "domain": "promptlayer.com", "email": "magnus@promptlayer.com", "name": "Magnus Dahl", "role": "Co-Founder & CEO", "vuln": "Async prompt version tracking overhead and client-side middleware payload security"},
    {"company": "PostHog", "website": "https://posthog.com", "domain": "posthog.com", "email": "james@posthog.com", "name": "James Hawkins", "role": "Co-Founder & CEO", "vuln": "ClickHouse ingestion buffer tuning and session replay DOM masking compliance"},
    {"company": "Tinybird", "website": "https://tinybird.co", "domain": "tinybird.co", "email": "javi@tinybird.co", "name": "Javi Santana", "role": "Co-Founder", "vuln": "Real-time SQL API endpoint concurrency limits and materialized view rebuild overhead"},
    {"company": "Upstash", "website": "https://upstash.com", "domain": "upstash.com", "email": "enes@upstash.com", "name": "Enes Akar", "role": "Founder & CEO", "vuln": "Serverless Redis / QStash HTTP connection keep-alive and regional replication latency"},
    {"company": "Convex", "website": "https://convex.dev", "domain": "convex.dev", "email": "sujay@convex.dev", "name": "Sujay Jayakar", "role": "Co-Founder & CTO", "vuln": "Deterministic transactional function conflicts and reactive query subscription load"},
    {"company": "Attio", "website": "https://attio.com", "domain": "attio.com", "email": "nicolas@attio.com", "name": "Nicolas Bustamante", "role": "Co-Founder & CEO", "vuln": "Dynamic relational CRM schema indexing and real-time multiplayer sync conflict resolution"},
    {"company": "June.so", "website": "https://june.so", "domain": "june.so", "email": "enzo@june.so", "name": "Enzo Avigo", "role": "Co-Founder & CEO", "vuln": "B2B product analytics account-level aggregation queries and Segment integration idempotency"},
    {"company": "Polar.sh", "website": "https://polar.sh", "domain": "polar.sh", "email": "birk@polar.sh", "name": "Birk Jernstrom", "role": "Founder & CEO", "vuln": "Open source monetization webhook verification and global merchant-of-record payout compliance"},
    {"company": "Lago", "website": "https://getlago.com", "domain": "getlago.com", "email": "anh-tho@getlago.com", "name": "Anh-Tho Chuong", "role": "Co-Founder & CEO", "vuln": "Metering event ingestion throughput and complex usage-based pricing rounding inaccuracies"},
    {"company": "incident.io", "website": "https://incident.io", "domain": "incident.io", "email": "stephen@incident.io", "name": "Stephen Whitworth", "role": "Co-Founder & CEO", "vuln": "Real-time Slack incident war room state sync and post-mortem retrospective export formatting"},
    {"company": "Deciphex", "website": "https://deciphex.com", "domain": "deciphex.com", "email": "don@deciphex.com", "name": "Donal O'Shea", "role": "Founder & CEO", "vuln": "Digital pathology whole-slide image tile streaming latency and DICOM metadata PHI redaction"},
    {"company": "Osmind", "website": "https://osmind.org", "domain": "osmind.org", "email": "lucia@osmind.org", "name": "Lucia Huang", "role": "Co-Founder & CEO", "vuln": "EHR clinical trial data pipeline isolation and psychiatric outcome measure charting encryption"},
    {"company": "Fold Health", "website": "https://fold.health", "domain": "fold.health", "email": "abhy@fold.health", "name": "Abhy Thomas", "role": "Co-Founder & CEO", "vuln": "Healthcare CRM interoperability FHIR API mapping and asynchronous patient task routing"},
    {"company": "Zus Health", "website": "https://zushealth.com", "domain": "zushealth.com", "email": "jonathan@zushealth.com", "name": "Jonathan Bush", "role": "Founder & CEO", "vuln": "Cross-EHR patient record deduplication and CommonWell/Carequality gateway timeouts"},
    {"company": "Healthie", "website": "https://gethealthie.com", "domain": "gethealthie.com", "email": "erica@gethealthie.com", "name": "Erica Jain", "role": "Co-Founder & CEO", "vuln": "Multi-tenant clinical scheduling calendar sync race conditions and Stripe clinical billing split ledgers"},
    {"company": "Ribbon Health", "website": "https://ribbonhealth.com", "domain": "ribbonhealth.com", "email": "nate@ribbonhealth.com", "name": "Nate Maslak", "role": "Co-Founder & CEO", "vuln": "Healthcare provider directory NPI data freshness and insurance plan network taxonomy validation"},
    {"company": "Modern Treasury", "website": "https://moderntreasury.com", "domain": "moderntreasury.com", "email": "dimitri@moderntreasury.com", "name": "Dimitri Dadiomov", "role": "Co-Founder & CEO", "vuln": "Bank ledger idempotency keys and multi-rail ACH/wire reconciliation state machine locks"},
    {"company": "Lithic", "website": "https://lithic.com", "domain": "lithic.com", "email": "bo@lithic.com", "name": "Bo Jiang", "role": "Co-Founder & CEO", "vuln": "Card issuing auth stream authorization decision latency (<100ms) and fraud webhook retries"},
    {"company": "Persona", "website": "https://withpersona.com", "domain": "withpersona.com", "email": "rick@withpersona.com", "name": "Rick Song", "role": "Co-Founder & CEO", "vuln": "Identity verification selfie biometric frame encryption and government ID OCR fallback parsing"},
    {"company": "Middesk", "website": "https://middesk.com", "domain": "middesk.com", "email": "kyle@middesk.com", "name": "Kyle Allison", "role": "Co-Founder & CEO", "vuln": "Secretary of State corporate registry scraping rate limits and business tax ID validation caching"},
    {"company": "Sardine", "website": "https://sardine.ai", "domain": "sardine.ai", "email": "soups@sardine.ai", "name": "Soups Ranjan", "role": "Co-Founder & CEO", "vuln": "Device biometric telemetry fingerprinting and real-time fraud scoring API pipeline backpressure"},
    {"company": "Alloy", "website": "https://alloy.com", "domain": "alloy.com", "email": "tommy@alloy.com", "name": "Tommy Nicholas", "role": "Co-Founder & CEO", "vuln": "Identity decision engine waterfall rule evaluation timeout and audit-trail immutability"},
    {"company": "Resend", "website": "https://resend.com", "domain": "resend.com", "email": "zeno@resend.com", "name": "Zeno Rocha", "role": "Founder & CEO", "vuln": "React Email preview rendering edge isolation and transactional sending API key permissions"},
    {"company": "Cal.com", "website": "https://cal.com", "domain": "cal.com", "email": "peer@cal.com", "name": "Peer Richelsen", "role": "Co-Founder & CEO", "vuln": "Timezone boundary edge cases in booking slots and calendar provider OAuth token refresh expiry"},
    {"company": "Raycast", "website": "https://raycast.com", "domain": "raycast.com", "email": "thomas@raycast.com", "name": "Thomas Paul Mann", "role": "Co-Founder & CEO", "vuln": "Extension store bundle signing verification and encrypted cloud sync conflict handling"},
    {"company": "Plain", "website": "https://plain.com", "domain": "plain.com", "email": "matt@plain.com", "name": "Matt Hodges", "role": "Co-Founder & CEO", "vuln": "Support thread WebSocket broadcasting and customer timeline event ordering guarantees"},
    {"company": "Langbase", "website": "https://langbase.com", "domain": "langbase.com", "email": "ahmad@langbase.com", "name": "Ahmad Awais", "role": "Founder & CEO", "vuln": "Serverless Pipe execution cold start optimization and vector memory retrieval indexing"},
    {"company": "Vellum", "website": "https://vellum.ai", "domain": "vellum.ai", "email": "akash@vellum.ai", "name": "Akash Sharma", "role": "Co-Founder & CEO", "vuln": "Workflow node branching state persistence and model regression prompt evaluation queues"},
    {"company": "Mendable", "website": "https://mendable.ai", "domain": "mendable.ai", "email": "eric@mendable.ai", "name": "Eric Ciarla", "role": "Co-Founder & CEO", "vuln": "Documentation crawler re-indexing scheduling and RAG hallucination citation verification"},
    {"company": "Inkeep", "website": "https://inkeep.com", "domain": "inkeep.com", "email": "nick@inkeep.com", "name": "Nick Cooper", "role": "Founder & CEO", "vuln": "Embedded search widget CSP restrictions and multi-tenant knowledge base isolation"}
]

resolver = dns.resolver.Resolver()
resolver.timeout = 1.0
resolver.lifetime = 1.5

def check_one(c):
    dom = c['domain']
    try:
        ans = resolver.resolve(dom, 'MX')
        mx_list = [str(r.exchange).rstrip('.') for r in ans]
        if mx_list:
            c['mx'] = mx_list
            c['status'] = 'DELIVERABLE'
            return c
    except Exception as e:
        c['status'] = 'FAILED'
        c['error'] = str(e)
    return c

print(f"Resolving {len(candidates)} domains with ThreadPoolExecutor...")
results = []
with ThreadPoolExecutor(max_workers=10) as executor:
    futures = [executor.submit(check_one, c) for c in candidates]
    for fut in as_completed(futures):
        results.append(fut.result())

verified = [r for r in results if r.get('status') == 'DELIVERABLE']
print(f"Verified MX count: {len(verified)} / {len(candidates)}")
for v in verified[:10]:
    print(f"  [OK] {v['company']} ({v['domain']}) -> {v['mx'][0]}")

with open('e:/megicode/outreach/pipelines/verified_saas_candidates.json', 'w', encoding='utf-8') as f:
    json.dump(verified, f, indent=2)
print("Saved to e:/megicode/outreach/pipelines/verified_saas_candidates.json")
