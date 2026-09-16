


export const blogPosts = [
    {
    
        slug: 'building-digital-products-that-stay-useful',
        category: 'Engineering',
        image: null,
        tags: ['Product thinking', 'Web development', 'UX'],
        title: 'Building digital products that stay useful',
        excerpt: 'A practical look at the decisions that make a product feel clear, fast, and ready for its next chapter.',
        date: 'Sep 12, 2026',
        readTime: '5 min read',
        body: [
        'The best digital products do not ask users to admire the machinery behind them. They make the next useful action feel obvious, then get out of the way.',
        'That clarity starts before implementation. A small set of strong constraints gives a product a recognizable shape: fewer competing actions, language that sounds human, and interfaces that keep their promises at every screen size.',
        'The work is never really finished, but it can stay useful. Build for the person using the product today, leave room for tomorrow, and keep improving the details that earn trust.',
        ],
    },
    {
        slug: 'small-interfaces-strong-opinions',
        category: 'Design systems',
        image: null,
        tags: ['Design systems', 'UI design', 'Consistency'],
        title: 'Small interfaces, strong opinions',
        excerpt: 'Why thoughtful defaults and a few well-chosen details can give a digital experience its own point of view.',
        date: 'Aug 28, 2026',
        readTime: '4 min read',
        body: [
        'A design system is not just a bag of reusable parts. It is a shared point of view about hierarchy, rhythm, feedback, and the amount of attention each decision deserves.',
        'The strongest systems make everyday choices easier. They give buttons a consistent voice, make states legible, and let teams spend more energy on the parts of a product that are genuinely new.',
        'Opinionated does not have to mean rigid. Good systems establish a foundation, then leave enough space for the product and its people to sound like themselves.',
        ],
    },
    {
        slug: 'best-log-and-audit-practice',
        category: 'Security & observability',
        image: null,
        tags: ['Logging', 'Auditing', 'Security', 'Compliance'],
        title: 'Best Log and Audit Practice',
        excerpt: 'A production-ready architecture for high-fidelity observability, accountable user activity, and tamper-resistant audit trails.',
        date: 'Sep 15, 2026',
        readTime: '10 min read',
        body: [
            {
                heading: 'System overview',
                paragraphs: [
                    'Production logging works best as layered observability rather than one monolithic log file. Separate services and purpose-built storage make each signal easier to query, protect, retain, and investigate.',
                    'The core categories are activity logs for user behavior, audit logs for business-entity changes, API logs for inbound and outbound requests, and system logs for operational health and failures.',
                ],
                bullets: [
                    'Activity log: records actions such as login, logout, and registration, along with the subject and useful metadata.',
                    'Audit log: records CRUD changes with the record ID, old values, new values, and responsible entity.',
                    'API log: records payloads, HTTP status, direction, and response time for network traffic.',
                    'System log: records errors, warnings, and background-job failures.',
                ],
            },
            {
                heading: 'The auditing engine',
                paragraphs: [
                    'Model tracking can be automated with a reusable Auditable interface or mixin and an observer or event-listener pattern. Most modern ORMs provide lifecycle hooks that support this approach, even though the API names differ between frameworks.',
                    'The auditable contract should let a model exclude noisy attributes such as updated_at or last_login_at and inject domain-specific metadata into every audit entry.',
                ],
                bullets: [
                    'Create: record the initial state after the new data is stored.',
                    'Update: use a change-detection helper to capture exact old_values and new_values.',
                    'Delete: capture the final state before the record is removed.',
                ],
            },
            {
                heading: 'API monitoring and observability',
                paragraphs: [
                    'API communication is a critical telemetry source for diagnosing performance bottlenecks and identifying failed authentication attempts. Monitoring should cover both directions of traffic.',
                ],
                bullets: [
                    'Inbound monitoring: middleware captures the request payload, response payload, HTTP status code, and response time in milliseconds.',
                    'Outbound monitoring: a request wrapper captures the outgoing payload and the resulting response details.',
                ],
            },
            {
                heading: 'Security, masking, and integrity',
                paragraphs: [
                    'Every request, response, and metadata payload should pass through a recursive masking service before it reaches the database. Sensitive keys such as password, api_key, card_number, and cvv should be replaced with a [MASKED] placeholder.',
                    'For stronger integrity guarantees, hash chaining links each record to the checksum of the previous record. A SHA-256 checksum should be generated from deterministic record data while excluding fields such as IDs and timestamps where necessary.',
                    'A trustworthy implementation also needs verification tools: one to verify a record checksum, one to verify a range of chain links, and one to produce a high-level tamper detection report with the exact break and reason.',
                ],
            },
            {
                heading: 'Retention and safe pruning',
                paragraphs: [
                    'Hash chaining means deleting an individual record can break the chain of trust. Retention therefore needs a deliberate archive-and-prune process aligned with the product\'s regulatory obligations and privacy requirements.',
                ],
                bullets: [
                    'Define retention windows, such as 90 days for API logs and one year for audit logs, based on applicable guidance and business requirements.',
                    'Export records to secure WORM storage, such as an Object Lock-enabled archive, before removing them from the active database.',
                    'Reset the active chain at the pruning boundary by making the retained boundary record the new genesis block, storing its hash as the anchor, and setting previous_checksum to null.',
                ],
            },
        ],
    },
    {
        slug: 'what-i-learned-shipping-in-public',
        category: 'Behind the build',
        image: null,
        tags: ['Process', 'Iteration', 'Open source'],
        title: 'What I learned shipping in public',
        excerpt: 'Notes from the workbench: experiments, useful constraints, and the habits that keep momentum honest.',
        date: 'Aug 09, 2026',
        readTime: '6 min read',
        body: [
        'Shipping in public changes the feedback loop. The work becomes easier to discuss because the decisions, rough edges, and small wins are visible while they are still fresh.',
        'It also makes consistency matter. A small habit of documenting what changed can become a useful record of how a product found its shape and why a tradeoff was worth making.',
        'The goal is not to perform certainty. It is to make progress legible, invite better questions, and keep the distance between an idea and a working thing pleasantly short.',
        ],
    },
];
