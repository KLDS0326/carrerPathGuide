export const translations = {
    en: {
        hero: {
            title: "Career Path Guidebook",
            subtitle: "Choose your destiny: The Stability of a Financial Giant or the Agility of a Tech Innovator."
        },
        comparison: {
            category: "Category",
            planA: "Plan A (4 Major Banks)",
            planB: "Plan B (Kakao Bank)",
            items: [
                { category: 'Core Value', planA: 'Business Logic & Stability', planB: 'High Traffic & Agility' },
                { category: 'Language', planA: 'Modern Java (Java 17+)', planB: 'Kotlin' },
                { category: 'Data', planA: 'Oracle, SQL Tuning (SQLP)', planB: 'MySQL, JPA, Redis' },
                { category: 'Architecture', planA: 'Monolith → MSA (Transitional)', planB: 'Pure MSA, Event-Driven (Kafka)' },
                { category: 'Infrastructure', planA: 'On-Premise + Private Cloud', planB: 'AWS, Kubernetes (Cloud Native)' },
                { category: 'My Weapon', planA: '"Master of Complex Loan Logic"', planB: '"Tech-Driven Financial Domain Expert"' },
            ]
        },
        roadmap: {
            title: "Detailed Roadmap",
            planA: "Plan A: Major Banks",
            planB: "Plan B: Kakao Bank",
            planADesc: "Focus on stability, complex business logic, and large-scale data handling.",
            planBDesc: "Focus on agility, high traffic, and cloud-native technologies.",
            focusA: "Deep understanding of business domain is your shield.",
            focusB: "Technical excellence and speed are your sword.",
            steps: {
                A: [
                    { title: "Language: Modern Java Mastery", details: "Deep dive into Java 17+. Master Stream API, Lambda, and Optional. Understand JVM internals (GC tuning, Memory model) for high stability." },
                    { title: "Data: Oracle & SQL Tuning", details: "Get SQLP certification. Master execution plans, indexing strategies, and complex joins. Financial data requires absolute precision and performance." },
                    { title: "Architecture: Monolith to MSA", details: "Understand the transition. Learn how to strangle the monolith. Study Domain-Driven Design (DDD) to decompose complex financial domains." },
                    { title: "Infrastructure: Hybrid Cloud", details: "Learn Linux internals. Understand On-Premise constraints vs Private Cloud (OpenShift). Security compliance is key." }
                ],
                B: [
                    { title: "Language: Kotlin & Functional Programming", details: "Switch to Kotlin. Embrace null safety and coroutines for asynchronous programming. Write concise, expressive code." },
                    { title: "Data: MySQL, JPA & Redis", details: "Master JPA for productivity. Use Redis for caching high-traffic data. Understand eventual consistency and distributed transactions." },
                    { title: "Architecture: Event-Driven MSA", details: "Master Kafka. Build decoupled systems. Implement Circuit Breakers and Retry patterns for resilience." },
                    { title: "Infrastructure: AWS & Kubernetes", details: "Become Cloud Native. Master Docker & K8s. Infrastructure as Code (Terraform). CI/CD pipelines (GitHub Actions)." }
                ]
            }
        },
        weapon: {
            title: "Choose Your Weapon",
            planA: {
                title: "Plan A Weapon",
                quote: "\"The Master of Complex Loan Logic\"",
                desc: "Your strength lies in navigating the labyrinth of financial regulations and business rules. You don't just write code; you ensure the stability of the nation's financial backbone. You are the guardian of reliability."
            },
            planB: {
                title: "Plan B Weapon",
                quote: "\"The Tech-Driven Financial Domain Expert\"",
                desc: "Your strength is speed and innovation. You use cutting-edge technology to solve old financial problems. You don't just maintain; you disrupt. You are the architect of the future."
            }
        },
        footer: "© 2025 Career Path Guidebook. Choose Wisely."
    },
    ko: {
        hero: {
            title: "커리어 패스 가이드북",
            subtitle: "당신의 운명을 선택하세요: 금융 거인의 안정성 또는 기술 혁신가의 민첩성."
        },
        comparison: {
            category: "구분",
            planA: "Plan A (4대 은행 차세대 리더)",
            planB: "Plan B (카카오뱅크 이직)",
            items: [
                { category: '핵심 가치', planA: '비즈니스 로직 & 안정성', planB: '대용량 트래픽 & 민첩성' },
                { category: '언어', planA: 'Modern Java (Java 17+)', planB: 'Kotlin' },
                { category: '데이터', planA: 'Oracle, SQL 튜닝 (SQLP)', planB: 'MySQL, JPA, Redis' },
                { category: '아키텍처', planA: 'Monolith → MSA (과도기적)', planB: 'Pure MSA, 이벤트 기반 (Kafka)' },
                { category: '인프라', planA: '온프레미스 + 프라이빗 클라우드', planB: 'AWS, Kubernetes (클라우드 네이티브)' },
                { category: '나의 무기', planA: '"복잡한 여신 업무를 꿰뚫는 자"', planB: '"금융 도메인을 기술로 구현하는 자"' },
            ]
        },
        roadmap: {
            title: "상세 로드맵",
            planA: "Plan A: 4대 시중은행",
            planB: "Plan B: 카카오뱅크",
            planADesc: "안정성, 복잡한 비즈니스 로직, 대규모 데이터 처리에 집중합니다.",
            planBDesc: "민첩성, 대용량 트래픽 처리, 클라우드 네이티브 기술에 집중합니다.",
            focusA: "비즈니스 도메인에 대한 깊은 이해가 당신의 방패입니다.",
            focusB: "기술적 탁월함과 속도가 당신의 검입니다.",
            steps: {
                A: [
                    { title: "언어: Modern Java 마스터", details: "Java 17+ 심층 학습. Stream API, Lambda, Optional 마스터. 높은 안정성을 위한 JVM 내부 구조(GC 튜닝, 메모리 모델) 이해." },
                    { title: "데이터: Oracle & SQL 튜닝", details: "SQLP 자격증 취득. 실행 계획, 인덱싱 전략, 복잡한 조인 마스터. 금융 데이터는 절대적인 정확성과 성능을 요구합니다." },
                    { title: "아키텍처: Monolith to MSA", details: "전환 과정 이해. 스트랭글러 패턴 학습. 복잡한 금융 도메인 분해를 위한 도메인 주도 설계(DDD) 연구." },
                    { title: "인프라: 하이브리드 클라우드", details: "리눅스 내부 구조 학습. 온프레미스 제약사항 vs 프라이빗 클라우드(OpenShift) 이해. 보안 컴플라이언스가 핵심." }
                ],
                B: [
                    { title: "언어: Kotlin & 함수형 프로그래밍", details: "Kotlin으로 전환. 비동기 프로그래밍을 위한 Null 안전성과 코루틴 수용. 간결하고 표현력 있는 코드 작성." },
                    { title: "데이터: MySQL, JPA & Redis", details: "생산성을 위한 JPA 마스터. 대용량 트래픽 캐싱을 위한 Redis 활용. 최종 일관성과 분산 트랜잭션 이해." },
                    { title: "아키텍처: 이벤트 기반 MSA", details: "Kafka 마스터. 결합도 낮은 시스템 구축. 회복 탄력성을 위한 서킷 브레이커 및 재시도 패턴 구현." },
                    { title: "인프라: AWS & Kubernetes", details: "클라우드 네이티브화. Docker & K8s 마스터. IaC(Terraform). CI/CD 파이프라인(GitHub Actions)." }
                ]
            }
        },
        weapon: {
            title: "당신의 무기를 선택하세요",
            planA: {
                title: "Plan A의 무기",
                quote: "\"복잡한 여신 업무를 꿰뚫는 자\"",
                desc: "당신의 힘은 복잡한 금융 규제와 비즈니스 규칙의 미로를 헤쳐나가는 데 있습니다. 당신은 단순히 코드를 짜는 것이 아니라, 국가 금융 중추의 안정성을 책임집니다. 당신은 신뢰의 수호자입니다."
            },
            planB: {
                title: "Plan B의 무기",
                quote: "\"금융 도메인을 기술로 구현하는 자\"",
                desc: "당신의 힘은 속도와 혁신입니다. 당신은 최첨단 기술을 사용하여 오래된 금융 문제를 해결합니다. 당신은 단순히 유지보수하는 것이 아니라, 파괴적 혁신을 일으킵니다. 당신은 미래의 설계자입니다."
            }
        },
        footer: "© 2025 커리어 패스 가이드북. 현명하게 선택하세요."
    }
};
