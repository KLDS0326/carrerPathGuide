export const dashboardData = {
    profile: {
        name: "Financial Hybrid Architect",
        dDay: "2028-03-01",
        startDay: "2025-03-01"
    },
    roadmap: [
        {
            yearId: 1,
            yearTitle: "Year 1: Foundation (무기 교체)",
            quarters: [
                {
                    qId: "Y1-Q1",
                    period: "1~3월",
                    theme: "데이터와 언어의 재정의",
                    progress: 0,
                    weeks: [
                        {
                            weekId: "w1",
                            weekLabel: "Week 1",
                            focus: "Warm-up & Setup",
                            tasks: [
                                { text: "[SQLP] '오라클 성능 고도화' 1권 구매 및 목차/서론 분석", done: false, tag: "Data" },
                                { text: "[Java] 사내 코드 중 리팩토링할 'For-loop' 로직 3개 선정", done: false, tag: "Code" },
                                { text: "[Setup] 개인 학습용 Git Repository 생성 및 환경설정", done: false, tag: "Infra" }
                            ]
                        },
                        {
                            weekId: "w2",
                            weekLabel: "Week 2",
                            focus: "SQL 아키텍처 & Java Stream",
                            tasks: [
                                { text: "[SQLP] 1장 아키텍처 기반 DB I/O 메커니즘 정리 (블로그)", done: false, tag: "Data" },
                                { text: "[Java] 선정된 로직 1개 Stream API로 변환 코딩", done: false, tag: "Code" }
                            ]
                        },
                        {
                            weekId: "w3",
                            weekLabel: "Week 3",
                            focus: "인덱스 원리 & Optional",
                            tasks: [
                                { text: "[SQLP] 인덱스 구조 및 탐색 원리 학습", done: false, tag: "Data" },
                                { text: "[Java] Optional을 활용한 Null Safety 방어 로직 적용", done: false, tag: "Code" }
                            ]
                        },
                        {
                            weekId: "w4",
                            weekLabel: "Week 4",
                            focus: "조인 원리 & 불변 객체",
                            tasks: [
                                { text: "[SQLP] NL조인, Hash조인, Merge조인 메커니즘 도식화", done: false, tag: "Data" },
                                { text: "[Java] DTO를 Java Record(불변 객체)로 변환해보기", done: false, tag: "Code" },
                                { text: "[Review] 1개월 차 학습 회고 및 기록", done: false, tag: "Review" }
                            ]
                        },
                        {
                            weekId: "w5",
                            weekLabel: "Week 5",
                            focus: "실무 쿼리 분석 & Kotlin 찍먹",
                            tasks: [
                                { text: "[SQLP] 회사 업무 중 가장 느린 쿼리 실행계획 추출", done: false, tag: "Data" },
                                { text: "[Kotlin] Kotlin 기본 문법 (변수, 함수, Null Safety) 학습", done: false, tag: "Lang" }
                            ]
                        },
                        {
                            weekId: "w6",
                            weekLabel: "Week 6",
                            focus: "실행계획 분석 & Kotlin 실습",
                            tasks: [
                                { text: "[SQLP] 추출한 실행계획의 비효율 구간(Full Scan 등) 찾기", done: false, tag: "Data" },
                                { text: "[Kotlin] Java로 짰던 Stream 로직을 Kotlin으로 변환해보기", done: false, tag: "Lang" }
                            ]
                        },
                        {
                            weekId: "w7",
                            weekLabel: "Week 7",
                            focus: "쿼리 튜닝 시도",
                            tasks: [
                                { text: "[SQLP] 힌트(Hint)를 사용하여 실행계획 변경 테스트", done: false, tag: "Data" },
                                { text: "[Study] 스터디 그룹에 쿼리 튜닝 사례 공유", done: false, tag: "Share" }
                            ]
                        },
                        {
                            weekId: "w8",
                            weekLabel: "Week 8",
                            focus: "중간 점검 & 심화",
                            tasks: [
                                { text: "[SQLP] 서브쿼리 Unnesting 등 쿼리 변환 원리 학습", done: false, tag: "Data" },
                                { text: "[Review] 2개월 차 회고: Plan A와 B의 균형 점검", done: false, tag: "Review" }
                            ]
                        },
                        {
                            weekId: "w9",
                            weekLabel: "Week 9",
                            focus: "Java 로직으로 SQL 대체",
                            tasks: [
                                { text: "[Hybrid] 복잡한 PL/SQL 프로시저 하나를 Java 로직으로 이관 설계", done: false, tag: "Arch" },
                                { text: "[Action] 해당 로직 단위 테스트(JUnit) 작성", done: false, tag: "Test" }
                            ]
                        },
                        {
                            weekId: "w10",
                            weekLabel: "Week 10",
                            focus: "실무 적용 (소규모)",
                            tasks: [
                                { text: "[Apply] 리팩토링한 코드를 사내 개발서버(또는 로컬)에 적용", done: false, tag: "Work" },
                                { text: "[Output] 적용 전후 성능/가독성 비교 문서 작성", done: false, tag: "Doc" }
                            ]
                        },
                        {
                            weekId: "w11",
                            weekLabel: "Week 11",
                            focus: "지식 공유",
                            tasks: [
                                { text: "[Share] 팀 세미나: 'Legacy 쿼리 분석 및 개선기' 발표", done: false, tag: "Lead" },
                                { text: "[Blog] 1분기 기술적 배움 블로그 포스팅 완료", done: false, tag: "Brand" }
                            ]
                        },
                        {
                            weekId: "w12",
                            weekLabel: "Week 12",
                            focus: "Q1 회고 & Q2 준비",
                            tasks: [
                                { text: "[Final] Q1 목표 달성률 분석 및 Q2 상세 계획(주간) 수립", done: false, tag: "Manage" },
                                { text: "[Rest] 주말 하루 온전한 휴식 (보상)", done: false, tag: "Life" }
                            ]
                        }
                    ]
                },
                {
                    "qId": "Y1-Q2",
                    "period": "4~6월",
                    "theme": "아키텍처 전환 (Spring Deep Dive & JPA)",
                    "weeks": [
                        { "weekId": "y1q2-w1", "weekLabel": "Week 1", "focus": "Transaction Deep Dive (1)", "tasks": [{ "text": "Spring @Transactional 동작 원리(AOP/Proxy) 학습", "done": false, "tag": "Core" }, { "text": "Checked vs Unchecked Exception 롤백 정책 테스트", "done": false, "tag": "Test" }] },
                        { "weekId": "y1q2-w2", "weekLabel": "Week 2", "focus": "Transaction Deep Dive (2)", "tasks": [{ "text": "전파 레벨(Propagation) 7가지 시나리오별 테스트 코드 작성", "done": false, "tag": "Core" }, { "text": "REQUIRES_NEW 사용 시 데드락 발생 케이스 분석", "done": false, "tag": "Core" }] },
                        { "weekId": "y1q2-w3", "weekLabel": "Week 3", "focus": "Concurrency Control (1)", "tasks": [{ "text": "DB Isolation Level (Read Committed vs Repeatable Read) 차이 이해", "done": false, "tag": "Data" }, { "text": "동시성 이슈 재현 테스트 (JMeter 활용)", "done": false, "tag": "Test" }] },
                        { "weekId": "y1q2-w4", "weekLabel": "Week 4", "focus": "Concurrency Control (2)", "tasks": [{ "text": "비관적 락(Pessimistic Lock - select for update) 적용 실습", "done": false, "tag": "Code" }, { "text": "낙관적 락(Optimistic Lock - Versioning) 적용 및 장단점 비교", "done": false, "tag": "Code" }] },
                        { "weekId": "y1q2-w5", "weekLabel": "Week 5", "focus": "JPA Basics (1)", "tasks": [{ "text": "MyBatis 쿼리 1개를 JPA Entity로 매핑해보기", "done": false, "tag": "Plan B" }, { "text": "영속성 컨텍스트(Persistence Context)와 1차 캐시 원리 이해", "done": false, "tag": "Plan B" }] },
                        { "weekId": "y1q2-w6", "weekLabel": "Week 6", "focus": "JPA Basics (2)", "tasks": [{ "text": "연관관계 매핑 (1:N, N:1) 및 양방향 매핑 주의점 학습", "done": false, "tag": "Plan B" }, { "text": "Cascade 옵션과 Orphan Removal 테스트", "done": false, "tag": "Plan B" }] },
                        { "weekId": "y1q2-w7", "weekLabel": "Week 7", "focus": "JPA Optimization", "tasks": [{ "text": "N+1 문제 의도적 발생 및 Fetch Join으로 해결", "done": false, "tag": "Perf" }, { "text": "EntityGraph를 이용한 동적 Fetching 적용", "done": false, "tag": "Perf" }] },
                        { "weekId": "y1q2-w8", "weekLabel": "Week 8", "focus": "QueryDSL", "tasks": [{ "text": "동적 쿼리 처리를 위한 QueryDSL 환경 설정", "done": false, "tag": "Plan B" }, { "text": "복잡한 검색 조건(BooleanBuilder) 구현", "done": false, "tag": "Code" }] },
                        { "weekId": "y1q2-w9", "weekLabel": "Week 9", "focus": "Redis Basics", "tasks": [{ "text": "Redis 자료구조(String, List, Hash, Set, ZSet) 실습", "done": false, "tag": "Tech" }, { "text": "Spring Boot RedisTemplate 설정 및 연동", "done": false, "tag": "Tech" }] },
                        { "weekId": "y1q2-w10", "weekLabel": "Week 10", "focus": "Caching Strategy", "tasks": [{ "text": "Look-aside vs Write-back 캐시 패턴 이해", "done": false, "tag": "Arch" }, { "text": "@Cacheable 어노테이션을 활용한 공통 코드 캐싱", "done": false, "tag": "Code" }] },
                        { "weekId": "y1q2-w11", "weekLabel": "Week 11", "focus": "Testing Strategy", "tasks": [{ "text": "JUnit5 + Mockito를 활용한 Service 레이어 단위 테스트", "done": false, "tag": "Test" }, { "text": "TestContainer를 활용한 통합 테스트 환경 구축", "done": false, "tag": "Test" }] },
                        { "weekId": "y1q2-w12", "weekLabel": "Week 12", "focus": "Q2 회고", "tasks": [{ "text": "Q2 학습 내용(JPA/Redis) 블로그 정리", "done": false, "tag": "Brand" }, { "text": "상반기 회고 및 하반기(Cloud/Kafka) 준비", "done": false, "tag": "Manage" }] }
                    ]
                },
                {
                    "qId": "Y1-Q3",
                    "period": "7~9월",
                    "theme": "인프라와 연결성 (Cloud & Kafka)",
                    "weeks": [
                        { "weekId": "y1q3-w1", "weekLabel": "Week 1", "focus": "AWS Basics", "tasks": [{ "text": "AWS 프리티어 계정 생성 및 IAM 사용자/권한 설정", "done": false, "tag": "Infra" }, { "text": "VPC, Subnet, Security Group 개념 잡기", "done": false, "tag": "Infra" }] },
                        { "weekId": "y1q3-w2", "weekLabel": "Week 2", "focus": "EC2 & RDS", "tasks": [{ "text": "EC2 인스턴스 생성 및 SSH 접속", "done": false, "tag": "Infra" }, { "text": "RDS(MySQL/MariaDB) 생성 및 로컬 워크벤치 연결", "done": false, "tag": "Infra" }] },
                        { "weekId": "y1q3-w3", "weekLabel": "Week 3", "focus": "Deployment (Legacy Style)", "tasks": [{ "text": "토이프로젝트 Build(jar) 파일을 EC2에 수동 배포", "done": false, "tag": "Ops" }, { "text": "nohup으로 백그라운드 실행 및 로그 확인", "done": false, "tag": "Ops" }] },
                        { "weekId": "y1q3-w4", "weekLabel": "Week 4", "focus": "Docker Basics", "tasks": [{ "text": "Docker Image, Container 개념 및 기본 명령어 실습", "done": false, "tag": "Infra" }, { "text": "내 애플리케이션을 위한 Dockerfile 작성", "done": false, "tag": "Code" }] },
                        { "weekId": "y1q3-w5", "weekLabel": "Week 5", "focus": "Docker Compose", "tasks": [{ "text": "docker-compose.yml 작성 (App + DB + Redis)", "done": false, "tag": "Infra" }, { "text": "로컬 개발 환경을 Docker Compose로 전환", "done": false, "tag": "Infra" }] },
                        { "weekId": "y1q3-w6", "weekLabel": "Week 6", "focus": "Container Registry", "tasks": [{ "text": "Docker Hub(또는 ECR)에 내 이미지 Push/Pull", "done": false, "tag": "Infra" }, { "text": "EC2에서 Docker Image를 받아 실행해보기", "done": false, "tag": "Ops" }] },
                        { "weekId": "y1q3-w7", "weekLabel": "Week 7", "focus": "Kafka Concepts", "tasks": [{ "text": "Message Queue vs Event Streaming 차이 이해", "done": false, "tag": "Arch" }, { "text": "Kafka Broker, Topic, Partition, Offset 개념 학습", "done": false, "tag": "Arch" }] },
                        { "weekId": "y1q3-w8", "weekLabel": "Week 8", "focus": "Kafka Hands-on", "tasks": [{ "text": "Docker Compose로 로컬 Kafka 클러스터 띄우기", "done": false, "tag": "Infra" }, { "text": "CLI로 메시지 Produce/Consume 테스트", "done": false, "tag": "Tech" }] },
                        { "weekId": "y1q3-w9", "weekLabel": "Week 9", "focus": "Spring for Kafka", "tasks": [{ "text": "Spring Boot에 Kafka 의존성 추가 및 설정", "done": false, "tag": "Code" }, { "text": "간단한 문자열 메시지 발행/수신 구현", "done": false, "tag": "Code" }] },
                        { "weekId": "y1q3-w10", "weekLabel": "Week 10", "focus": "Event Driven Design", "tasks": [{ "text": "토이프로젝트 기능 중 하나를 비동기 이벤트로 분리 (예: 알림)", "done": false, "tag": "Arch" }, { "text": "JSON 객체 메시지 직렬화/역직렬화 구현", "done": false, "tag": "Code" }] },
                        { "weekId": "y1q3-w11", "weekLabel": "Week 11", "focus": "Troubleshooting", "tasks": [{ "text": "Kafka Consumer Group 리밸런싱 현상 관찰", "done": false, "tag": "Ops" }, { "text": "메시지 중복 처리 방지(Idempotency) 아이디어 정리", "done": false, "tag": "Arch" }] },
                        { "weekId": "y1q3-w12", "weekLabel": "Week 12", "focus": "Q3 회고", "tasks": [{ "text": "AWS/Docker/Kafka 학습 내용 정리", "done": false, "tag": "Review" }, { "text": "클라우드 비용 체크 및 불필요 리소스 삭제 (중요!)", "done": false, "tag": "Ops" }] }
                    ]
                },
                {
                    "qId": "Y1-Q4",
                    "period": "10~12월",
                    "theme": "AI 융합 및 미래 준비 (System Design)",
                    "weeks": [
                        { "weekId": "y1q4-w1", "weekLabel": "Week 1", "focus": "System Design Basics", "tasks": [{ "text": "'가상 면접 사례로 배우는 대규모 시스템 설계 기초' 1~3장", "done": false, "tag": "Arch" }, { "text": "Scale-up vs Scale-out, 로드밸런싱 개념 정리", "done": false, "tag": "Arch" }] },
                        { "weekId": "y1q4-w2", "weekLabel": "Week 2", "focus": "DB Scaling", "tasks": [{ "text": "DB Replication (Master-Slave) 개념 학습", "done": false, "tag": "Data" }, { "text": "Sharding(샤딩)의 원리와 장단점 파악", "done": false, "tag": "Data" }] },
                        { "weekId": "y1q4-w3", "weekLabel": "Week 3", "focus": "System Design Practice", "tasks": [{ "text": "'URL 단축기 설계' 챕터 읽고 직접 다이어그램 그려보기", "done": false, "tag": "Arch" }, { "text": "동료들과 설계 내용 공유 및 피드백", "done": false, "tag": "Share" }] },
                        { "weekId": "y1q4-w4", "weekLabel": "Week 4", "focus": "AI Basics (LLM)", "tasks": [{ "text": "LLM(Large Language Model)의 기본 원리와 Token 개념", "done": false, "tag": "AI" }, { "text": "OpenAI API Key 발급 및 Postman 테스트", "done": false, "tag": "AI" }] },
                        { "weekId": "y1q4-w5", "weekLabel": "Week 5", "focus": "LangChain Starter", "tasks": [{ "text": "LangChain(Python or Java) 설치 및 Hello World", "done": false, "tag": "AI" }, { "text": "Prompt Template을 이용한 정형화된 질문 생성", "done": false, "tag": "Code" }] },
                        { "weekId": "y1q4-w6", "weekLabel": "Week 6", "focus": "RAG Concept", "tasks": [{ "text": "RAG(Retrieval-Augmented Generation) 아키텍처 이해", "done": false, "tag": "AI" }, { "text": "임베딩(Embedding)과 벡터(Vector)의 개념 학습", "done": false, "tag": "AI" }] },
                        { "weekId": "y1q4-w7", "weekLabel": "Week 7", "focus": "RAG Prototype (1)", "tasks": [{ "text": "사내 규정(공개 가능한 PDF) 텍스트 추출 실습", "done": false, "tag": "Data" }, { "text": "텍스트를 청킹(Chunking)하여 벡터 스토어에 저장", "done": false, "tag": "Code" }] },
                        { "weekId": "y1q4-w8", "weekLabel": "Week 8", "focus": "RAG Prototype (2)", "tasks": [{ "text": "질문과 유사한 문서를 검색(Retrieval)하는 로직 구현", "done": false, "tag": "Code" }, { "text": "검색된 문서를 프롬프트에 넣어 LLM 답변 생성", "done": false, "tag": "Code" }] },
                        { "weekId": "y1q4-w9", "weekLabel": "Week 9", "focus": "AI Integration", "tasks": [{ "text": "Spring Boot 서비스에 간단한 Chat API 붙이기", "done": false, "tag": "Project" }, { "text": "Streamlit 등으로 간단한 채팅 UI 만들어 연동", "done": false, "tag": "Project" }] },
                        { "weekId": "y1q4-w10", "weekLabel": "Week 10", "focus": "Year 1 Wrap-up", "tasks": [{ "text": "1년간의 기술 블로그 글 모아서 '올해의 회고' 작성", "done": false, "tag": "Brand" }, { "text": "사내 평가 및 성과 기술서 업데이트 (기술 중심)", "done": false, "tag": "Career" }] },
                        { "weekId": "y1q4-w11", "weekLabel": "Week 11", "focus": "Next Year Plan", "tasks": [{ "text": "Year 2 로드맵(Kubernetes, MSA) 재점검", "done": false, "tag": "Plan" }, { "text": "부족했던 CS 기초(네트워크, OS) 보완 계획", "done": false, "tag": "Plan" }] },
                        { "weekId": "y1q4-w12", "weekLabel": "Week 12", "focus": "Vacation", "tasks": [{ "text": "온전한 휴식 (Burnout 방지)", "done": false, "tag": "Life" }, { "text": "나에게 주는 선물 (키보드, 의자 등)", "done": false, "tag": "Life" }] }
                    ]
                }
            ]
        },
        {
            yearId: 2,
            yearTitle: "Year 2: Expansion (아키텍처 장악)",
            quarters: [
                {
                    qId: "Y2-Q1",
                    period: "1~3월",
                    theme: "Kubernetes & Cloud Native 정복",
                    progress: 0,
                    weeks: [
                        { weekId: "y2q1-w1", weekLabel: "Week 1", focus: "Docker Deep Dive", tasks: [{ text: "Container 격리 기술(Namespace, Cgroups) 원리 학습", done: false, tag: "Infra" }, { text: "Multi-stage Build로 Docker Image 용량 최적화 실습", done: false, tag: "Infra" }] },
                        { weekId: "y2q1-w2", weekLabel: "Week 2", focus: "K8s Architecture", tasks: [{ text: "K8s 클러스터 구조(Control Plane, Node) 도식화", done: false, tag: "Infra" }, { text: "Minikube 설치 및 기본 Pod 생애주기 테스트", done: false, tag: "Infra" }] },
                        { weekId: "y2q1-w3", weekLabel: "Week 3", focus: "K8s Objects (Basic)", tasks: [{ text: "Deployment, Service(ClusterIP, NodePort) 배포 실습", done: false, tag: "Infra" }, { text: "ReplicaSet을 이용한 Pod 스케일링 테스트", done: false, tag: "Infra" }] },
                        { weekId: "y2q1-w4", weekLabel: "Week 4", focus: "K8s Networking", tasks: [{ text: "Ingress Controller 설정 및 라우팅 규칙 적용", done: false, tag: "Infra" }, { text: "Service Discovery 원리(DNS) 파악", done: false, tag: "Infra" }] },
                        { weekId: "y2q1-w5", weekLabel: "Week 5", focus: "Storage & Config", tasks: [{ text: "PV, PVC를 활용한 DB 데이터 영속성 설정", done: false, tag: "Infra" }, { text: "ConfigMap과 Secret으로 환경변수 분리 관리", done: false, tag: "Infra" }] },
                        { weekId: "y2q1-w6", weekLabel: "Week 6", focus: "Workload Resources", tasks: [{ text: "StatefulSet으로 Redis/DB 클러스터 구축 시도", done: false, tag: "Infra" }, { text: "DaemonSet 활용 사례 분석 (로그 수집기 등)", done: false, tag: "Infra" }] },
                        { weekId: "y2q1-w7", weekLabel: "Week 7", focus: "Scheduling & Limit", tasks: [{ text: "Resource Request/Limit 설정 및 OOM Kill 유도 테스트", done: false, tag: "Infra" }, { text: "Node Affinity, Taints/Tolerations 설정 실습", done: false, tag: "Infra" }] },
                        { weekId: "y2q1-w8", weekLabel: "Week 8", focus: "Helm Package", tasks: [{ text: "Helm Chart 구조 이해 및 기존 앱 패키징", done: false, tag: "Infra" }, { text: "Public Repository에서 Prometheus 차트 설치", done: false, tag: "Infra" }] },
                        { weekId: "y2q1-w9", weekLabel: "Week 9", focus: "CKA 자격증 준비", tasks: [{ text: "CKA 기출 문제 풀이 (트러블 슈팅 위주)", done: false, tag: "Cert" }, { text: "etcd 백업 및 복구 시나리오 실습", done: false, tag: "Infra" }] },
                        { weekId: "y2q1-w10", weekLabel: "Week 10", focus: "CI/CD Pipeline", tasks: [{ text: "GitHub Actions + ArgoCD로 GitOps 파이프라인 구축", done: false, tag: "DevOps" }, { text: "Code Push 시 자동 빌드 및 K8s 배포 구현", done: false, tag: "DevOps" }] },
                        { weekId: "y2q1-w11", weekLabel: "Week 11", focus: "CKA 취득 & 정리", tasks: [{ text: "[Goal] CKA 자격증 시험 응시 및 취득", done: false, tag: "Cert" }, { text: "K8s 학습 내용 사내 기술 블로그 정리", done: false, tag: "Brand" }] },
                        { weekId: "y2q1-w12", weekLabel: "Week 12", focus: "Q1 회고", tasks: [{ text: "토이프로젝트 K8s 이관 완료 점검", done: false, tag: "Review" }, { text: "Q1 회고 및 Q2 MSA 학습 계획 수립", done: false, tag: "Manage" }] }
                    ]
                },
                {
                    qId: "Y2-Q2",
                    period: "4~6월",
                    theme: "MSA 패턴 & 분산 시스템 난제 해결",
                    weeks: [
                        { weekId: "y2q2-w1", weekLabel: "Week 1", focus: "MSA 개론 & DDD", tasks: [{ text: "도메인 주도 설계(DDD) 핵심 개념(Bounded Context) 학습", done: false, tag: "Arch" }, { text: "여신 업무를 Event Storming으로 분해해보기", done: false, tag: "Arch" }] },
                        { weekId: "y2q2-w2", weekLabel: "Week 2", focus: "API Gateway", tasks: [{ text: "Spring Cloud Gateway 구축 및 라우팅 설정", done: false, tag: "Tech" }, { text: "JWT 인증/인가 필터 Gateway에 적용", done: false, tag: "Tech" }] },
                        { weekId: "y2q2-w3", weekLabel: "Week 3", focus: "Service Discovery", tasks: [{ text: "Eureka 또는 K8s DNS를 통한 서비스 호출 구조 이해", done: false, tag: "Tech" }, { text: "OpenFeign을 활용한 선언적 HTTP 클라이언트 구현", done: false, tag: "Code" }] },
                        { weekId: "y2q2-w4", weekLabel: "Week 4", focus: "Resilience (1)", tasks: [{ text: "Resilience4j 서킷 브레이커(Circuit Breaker) 학습", done: false, tag: "Tech" }, { text: "외부 API 타임아웃/에러 시 Fallback 로직 구현", done: false, tag: "Code" }] },
                        { weekId: "y2q2-w5", weekLabel: "Week 5", focus: "Resilience (2)", tasks: [{ text: "Bulkhead(격벽) 패턴으로 장애 전파 차단 구현", done: false, tag: "Tech" }, { text: "Rate Limiter로 트래픽 제어 테스트", done: false, tag: "Tech" }] },
                        { weekId: "y2q2-w6", weekLabel: "Week 6", focus: "Distributed Tracing", tasks: [{ text: "Zipkin 또는 Jaeger 연동하여 분산 로그 추적", done: false, tag: "Ops" }, { text: "Trace ID를 통해 요청의 전체 흐름 시각화 확인", done: false, tag: "Ops" }] },
                        { weekId: "y2q2-w7", weekLabel: "Week 7", focus: "Event Driven (1)", tasks: [{ text: "Kafka를 활용한 서비스 간 비동기 통신 구현", done: false, tag: "Arch" }, { text: "Producer/Consumer ACK 설정 및 메시지 유실 방지 전략", done: false, tag: "Tech" }] },
                        { weekId: "y2q2-w8", weekLabel: "Week 8", focus: "Event Driven (2)", tasks: [{ text: "Transactional Outbox Pattern 개념 학습 및 적용", done: false, tag: "Arch" }, { text: "이벤트 발행과 DB 저장의 원자성(Atomicity) 보장 구현", done: false, tag: "Code" }] },
                        { weekId: "y2q2-w9", weekLabel: "Week 9", focus: "Distributed Tx (1)", tasks: [{ text: "분산 트랜잭션의 문제점(2PC vs Saga) 분석", done: false, tag: "Arch" }, { text: "Saga 패턴(Choreography) 설계", done: false, tag: "Arch" }] },
                        { weekId: "y2q2-w10", weekLabel: "Week 10", focus: "Distributed Tx (2)", tasks: [{ text: "보상 트랜잭션(Compensating Transaction) 로직 구현", done: false, tag: "Code" }, { text: "여신 신청 실패 시 포인트 차감 롤백 시나리오 테스트", done: false, tag: "Test" }] },
                        { weekId: "y2q2-w11", weekLabel: "Week 11", focus: "CQRS Pattern", tasks: [{ text: "명령(CUD)과 조회(R) 모델 분리 개념 학습", done: false, tag: "Arch" }, { text: "읽기 전용 DB(Replica)로 조회 트래픽 분산", done: false, tag: "Tech" }] },
                        { weekId: "y2q2-w12", weekLabel: "Week 12", focus: "Q2 회고", tasks: [{ text: "MSA 전환 시나리오 문서 작성 (Legacy to MSA)", done: false, tag: "Doc" }, { text: "상반기 학습 내용 사내 공유회 진행", done: false, tag: "Share" }] }
                    ]
                },
                {
                    qId: "Y2-Q3",
                    period: "7~9월",
                    theme: "성능 최적화 & 극한의 튜닝",
                    weeks: [
                        { weekId: "y2q3-w1", weekLabel: "Week 1", focus: "Performance Metrics", tasks: [{ text: "Throughput(TPS), Latency, Resource Usage 지표 정의", done: false, tag: "Perf" }, { text: "Prometheus + Grafana 대시보드 커스터마이징", done: false, tag: "Ops" }] },
                        { weekId: "y2q3-w2", weekLabel: "Week 2", focus: "Load Testing Basics", tasks: [{ text: "nGrinder 또는 JMeter 설치 및 스크립트 작성", done: false, tag: "Test" }, { text: "가상 유저(VUser) 시나리오 설계 (로그인 -> 조회 -> 신청)", done: false, tag: "Test" }] },
                        { weekId: "y2q3-w3", weekLabel: "Week 3", focus: "APM Deep Dive", tasks: [{ text: "Pinpoint/Scouter 설치 및 에이전트 연동", done: false, tag: "Ops" }, { text: "Call Tree 분석을 통한 병목 메서드 적출 훈련", done: false, tag: "Ops" }] },
                        { weekId: "y2q3-w4", weekLabel: "Week 4", focus: "DB Tuning (Adv)", tasks: [{ text: "대량 데이터 Insert 성능 비교 (JPA SaveAll vs JDBC Bulk)", done: false, tag: "Data" }, { text: "Deadlock 발생 상황 재현 및 인덱스 기반 해결", done: false, tag: "Data" }] },
                        { weekId: "y2q3-w5", weekLabel: "Week 5", focus: "Cache Tuning", tasks: [{ text: "Redis 캐시 Hit Rate 모니터링 및 TTL 최적화", done: false, tag: "Tech" }, { text: "Cache Stampede(대량 만료) 현상 방지 로직 적용", done: false, tag: "Code" }] },
                        { weekId: "y2q3-w6", weekLabel: "Week 6", focus: "JVM Tuning", tasks: [{ text: "Garbage Collection(G1GC, ZGC) 동작 원리 학습", done: false, tag: "Core" }, { text: "Heap Dump 분석을 통한 메모리 릭(Leak) 탐지", done: false, tag: "Core" }] },
                        { weekId: "y2q3-w7", weekLabel: "Week 7", focus: "Tomcat/WebFlux", tasks: [{ text: "Tomcat Thread Pool 설정에 따른 성능 변화 테스트", done: false, tag: "Core" }, { text: "Blocking I/O vs Non-Blocking I/O 성능 비교", done: false, tag: "Core" }] },
                        { weekId: "y2q3-w8", weekLabel: "Week 8", focus: "Network Tuning", tasks: [{ text: "TCP Connection Pool(HikariCP) 적정 사이즈 산정", done: false, tag: "Infra" }, { text: "Keep-Alive 설정 및 네트워크 레이턴시 최적화", done: false, tag: "Infra" }] },
                        { weekId: "y2q3-w9", weekLabel: "Week 9", focus: "Architecture Tuning", tasks: [{ text: "Scale-out(수평 확장) 시 성능 선형성 검증", done: false, tag: "Arch" }, { text: "비동기 처리를 통한 사용자 응답 속도 개선", done: false, tag: "Arch" }] },
                        { weekId: "y2q3-w10", weekLabel: "Week 10", focus: "Extreme Testing", tasks: [{ text: "임계치까지 부하를 주는 Stress Test 수행", done: false, tag: "Test" }, { text: "시스템이 뻗는 지점(Breakpoint) 확인 및 보강", done: false, tag: "Test" }] },
                        { weekId: "y2q3-w11", weekLabel: "Week 11", focus: "Tuning Report", tasks: [{ text: "성능 개선 전후 비교 리포트 작성 (수치 기반)", done: false, tag: "Doc" }, { text: "SQLP 지식을 활용한 쿼리 튜닝 사례 추가", done: false, tag: "Data" }] },
                        { weekId: "y2q3-w12", weekLabel: "Week 12", focus: "Q3 회고", tasks: [{ text: "나만의 성능 체크리스트 만들기", done: false, tag: "Review" }, { text: "Q3 회고 및 휴식", done: false, tag: "Life" }] }
                    ]
                },
                {
                    qId: "Y2-Q4",
                    period: "10~12월",
                    theme: "운영 안정성 & 장애 대응 (SRE)",
                    weeks: [
                        { weekId: "y2q4-w1", weekLabel: "Week 1", focus: "Logging Strategy", tasks: [{ text: "ELK(Elasticsearch, Logstash, Kibana) 스택 구축", done: false, tag: "Ops" }, { text: "구조화된 로그(JSON Logging) 적용 및 표준화", done: false, tag: "Code" }] },
                        { weekId: "y2q4-w2", weekLabel: "Week 2", focus: "Alerting", tasks: [{ text: "Prometheus Alertmanager 경보 규칙 설정", done: false, tag: "Ops" }, { text: "Slack/Teams로 장애 알림 연동 테스트", done: false, tag: "Ops" }] },
                        { weekId: "y2q4-w3", weekLabel: "Week 3", focus: "Chaos Engineering (1)", tasks: [{ text: "카오스 엔지니어링 개념 및 도구(Chaos Mesh) 학습", done: false, tag: "Test" }, { text: "운영 중 Pod 강제 종료 시 복구 시간 측정", done: false, tag: "Test" }] },
                        { weekId: "y2q4-w4", weekLabel: "Week 4", focus: "Chaos Engineering (2)", tasks: [{ text: "네트워크 지연(Latency) 주입 시 서비스 동작 확인", done: false, tag: "Test" }, { text: "DB 연결 단절 시나리오 테스트", done: false, tag: "Test" }] },
                        { weekId: "y2q4-w5", weekLabel: "Week 5", focus: "Security (DevSecOps)", tasks: [{ text: "SonarQube를 이용한 정적 코드 분석 및 보안 취약점 점검", done: false, tag: "Sec" }, { text: "Docker Image 보안 스캔 수행", done: false, tag: "Sec" }] },
                        { weekId: "y2q4-w6", weekLabel: "Week 6", focus: "Zero Downtime Deploy", tasks: [{ text: "Blue/Green 배포 전략 실습", done: false, tag: "DevOps" }, { text: "Canary 배포를 통한 리스크 최소화 전략 구현", done: false, tag: "DevOps" }] },
                        { weekId: "y2q4-w7", weekLabel: "Week 7", focus: "Post-Mortem", tasks: [{ text: "장애 사후 회고(Post-Mortem) 템플릿 작성", done: false, tag: "Culture" }, { text: "가상의 장애 상황에 대한 회고서 작성 연습", done: false, tag: "Doc" }] },
                        { weekId: "y2q4-w8", weekLabel: "Week 8", focus: "SRE Basics", tasks: [{ text: "SLO(목표 수준), SLI(지표), SLA(계약) 개념 정의", done: false, tag: "Ops" }, { text: "우리 팀 서비스의 Error Budget 산정해보기", done: false, tag: "Ops" }] },
                        { weekId: "y2q4-w9", weekLabel: "Week 9", focus: "Documentation", tasks: [{ text: "시스템 운영 매뉴얼(Runbook) 작성", done: false, tag: "Doc" }, { text: "Architecture Decision Record (ADR) 기록 습관화", done: false, tag: "Doc" }] },
                        { weekId: "y2q4-w10", weekLabel: "Week 10", focus: "Year 2 Review", tasks: [{ text: "2년 차 기술 습득 내용 총정리 (포트폴리오 업데이트)", done: false, tag: "Review" }, { text: "이력서에 'Cloud Native Architect' 역량 추가", done: false, tag: "Career" }] },
                        { weekId: "y2q4-w11", weekLabel: "Week 11", focus: "Tech Trend Check", tasks: [{ text: "최신 기술 트렌드(CNCF Landscape) 파악", done: false, tag: "Trend" }, { text: "3년 차 준비를 위한 AI/Data 기초 자료 수집", done: false, tag: "Plan" }] },
                        { weekId: "y2q4-w12", weekLabel: "Week 12", focus: "Year 2 Closing", tasks: [{ text: "연말 휴식 및 재충전", done: false, tag: "Life" }, { text: "Year 3 'Technical Leader' 도약을 위한 마인드셋", done: false, tag: "Mind" }] }
                    ]
                }
            ]
        },
        {
            yearId: 3,
            yearTitle: "Year 3: Integration (기술 리더십 & AI)",
            quarters: [
                {
                    qId: "Y3-Q1",
                    period: "1~3월",
                    theme: "Data Engineering Pipeline",
                    weeks: [
                        { weekId: "y3q1-w1", weekLabel: "Week 1", focus: "Data Pipeline Basics", tasks: [{ text: "ETL vs ELT 아키텍처 차이점 이해", done: false, tag: "Data" }, { text: "Batch Processing vs Stream Processing 비교", done: false, tag: "Data" }] },
                        { weekId: "y3q1-w2", weekLabel: "Week 2", focus: "Kafka Streams (1)", tasks: [{ text: "Kafka Streams API 기본 개념(KStream, KTable) 학습", done: false, tag: "Data" }, { text: "실시간 데이터 필터링 및 변환 로직 구현", done: false, tag: "Code" }] },
                        { weekId: "y3q1-w3", weekLabel: "Week 3", focus: "Kafka Streams (2)", tasks: [{ text: "Windowing 처리를 통한 시간 단위 집계 구현", done: false, tag: "Data" }, { text: "금융 거래 이상 징후(Fraud) 실시간 탐지 프로토타입", done: false, tag: "Project" }] },
                        { weekId: "y3q1-w4", weekLabel: "Week 4", focus: "Airflow Basics", tasks: [{ text: "Apache Airflow 구조(DAG, Task, Operator) 학습", done: false, tag: "Data" }, { text: "Python으로 간단한 배치 워크플로우 작성", done: false, tag: "Code" }] },
                        { weekId: "y3q1-w5", weekLabel: "Week 5", focus: "Workflow Automation", tasks: [{ text: "Legacy 배치 작업을 Airflow DAG로 마이그레이션 설계", done: false, tag: "Arch" }, { text: "작업 실패 시 재시도(Retry) 및 알림 설정", done: false, tag: "Ops" }] },
                        { weekId: "y3q1-w6", weekLabel: "Week 6", focus: "Data Lake/Warehouse", tasks: [{ text: "S3, Hadoop 등 데이터 저장소 개념 파악", done: false, tag: "Data" }, { text: "수집된 로그 데이터를 파일로 저장하는 파이프라인 구축", done: false, tag: "Data" }] },
                        { weekId: "y3q1-w7", weekLabel: "Week 7", focus: "Spark Basics", tasks: [{ text: "Apache Spark 분산 처리 프레임워크 기초 학습", done: false, tag: "Data" }, { text: "대용량 여신 데이터를 Spark로 집계 분석해보기", done: false, tag: "Code" }] },
                        { weekId: "y3q1-w8", weekLabel: "Week 8", focus: "Data Quality", tasks: [{ text: "데이터 정합성 검증 로직 파이프라인에 추가", done: false, tag: "Data" }, { text: "배치 작업 성능 최적화 (파티셔닝 등)", done: false, tag: "Perf" }] },
                        { weekId: "y3q1-w9", weekLabel: "Week 9", focus: "CDC (Change Data Capture)", tasks: [{ text: "Debezium을 활용한 DB 변경 사항 실시간 캡처 학습", done: false, tag: "Data" }, { text: "Legacy DB 변경분을 Kafka로 전송하는 구조 설계", done: false, tag: "Arch" }] },
                        { weekId: "y3q1-w10", weekLabel: "Week 10", focus: "Real-time Dashboard", tasks: [{ text: "수집된 실시간 데이터를 시각화(Grafana/Kibana) 하기", done: false, tag: "Project" }, { text: "임원진 보고용 '실시간 여신 현황 대시보드' PoC", done: false, tag: "Project" }] },
                        { weekId: "y3q1-w11", weekLabel: "Week 11", focus: "Pipeline Review", tasks: [{ text: "데이터 파이프라인 아키텍처 문서화", done: false, tag: "Doc" }, { text: "팀 내 데이터 엔지니어링 세미나 진행", done: false, tag: "Share" }] },
                        { weekId: "y3q1-w12", weekLabel: "Week 12", focus: "Q1 회고", tasks: [{ text: "데이터 엔지니어링 역량 점검", done: false, tag: "Review" }, { text: "Q2 AI/MLOps 준비", done: false, tag: "Plan" }] }
                    ]
                },
                {
                    qId: "Y3-Q2",
                    period: "4~6월",
                    theme: "AI Engineering & MLOps",
                    weeks: [
                        { weekId: "y3q2-w1", weekLabel: "Week 1", focus: "AI Model Basics", tasks: [{ text: "기본적인 머신러닝/딥러닝 모델 학습/추론 과정 이해", done: false, tag: "AI" }, { text: "사내 데이터팀과 협업 프로세스 파악", done: false, tag: "Work" }] },
                        { weekId: "y3q2-w2", weekLabel: "Week 2", focus: "Model Serving", tasks: [{ text: "학습된 모델을 API(Flask/FastAPI/Spring)로 서빙하기", done: false, tag: "AI" }, { text: "모델 버전 관리 및 배포 전략 수립", done: false, tag: "DevOps" }] },
                        { weekId: "y3q2-w3", weekLabel: "Week 3", focus: "RAG Advanced (1)", tasks: [{ text: "Vector DB(Pinecone/Milvus) 구축 및 임베딩 저장", done: false, tag: "AI" }, { text: "금융 문서를 청킹(Chunking)하여 벡터화하는 전처리", done: false, tag: "Code" }] },
                        { weekId: "y3q2-w4", weekLabel: "Week 4", focus: "RAG Advanced (2)", tasks: [{ text: "LLM과 Vector DB를 연동한 질의응답 시스템 고도화", done: false, tag: "AI" }, { text: "답변 정확도 향상을 위한 프롬프트 튜닝", done: false, tag: "AI" }] },
                        { weekId: "y3q2-w5", weekLabel: "Week 5", focus: "MLOps Pipeline (1)", tasks: [{ text: "Kubeflow 또는 MLflow 기본 개념 학습", done: false, tag: "AI" }, { text: "모델 학습부터 배포까지의 파이프라인 자동화 설계", done: false, tag: "Arch" }] },
                        { weekId: "y3q2-w6", weekLabel: "Week 6", focus: "MLOps Pipeline (2)", tasks: [{ text: "모델 성능 모니터링(Data Drift 감지) 시스템 구성", done: false, tag: "Ops" }, { text: "모델 재학습 트리거(Trigger) 구현", done: false, tag: "Code" }] },
                        { weekId: "y3q2-w7", weekLabel: "Week 7", focus: "GPU Resource Mgmt", tasks: [{ text: "K8s에서 GPU 리소스 스케줄링 설정", done: false, tag: "Infra" }, { text: "AI 워크로드를 위한 클러스터 최적화", done: false, tag: "Infra" }] },
                        { weekId: "y3q2-w8", weekLabel: "Week 8", focus: "AI Service Integration", tasks: [{ text: "기존 여신 시스템에 AI 부실 예측 스코어 연동", done: false, tag: "Project" }, { text: "AI 판단 결과를 심사역이 참고하는 UX/UI 제안", done: false, tag: "Project" }] },
                        { weekId: "y3q2-w9", weekLabel: "Week 9", focus: "AI Security", tasks: [{ text: "Prompt Injection 공격 방어 및 데이터 유출 방지", done: false, tag: "Sec" }, { text: "개인정보 비식별화 처리 후 AI 학습 활용", done: false, tag: "Sec" }] },
                        { weekId: "y3q2-w10", weekLabel: "Week 10", focus: "Innovation Project", tasks: [{ text: "'AI 기반 자동 여신 심사 도우미' MVP 개발", done: false, tag: "Project" }, { text: "사내 해커톤 또는 아이디어 공모전 출품", done: false, tag: "Challenge" }] },
                        { weekId: "y3q2-w11", weekLabel: "Week 11", focus: "Tech Blog", tasks: [{ text: "'금융 도메인에 MLOps 적용기' 블로그 작성", done: false, tag: "Brand" }, { text: "AI 엔지니어링 경험 공유", done: false, tag: "Share" }] },
                        { weekId: "y3q2-w12", weekLabel: "Week 12", focus: "Q2 회고", tasks: [{ text: "AI/ML 역량 내재화 점검", done: false, tag: "Review" }, { text: "하반기 리더십 강화 계획 수립", done: false, tag: "Plan" }] }
                    ]
                },
                {
                    qId: "Y3-Q3",
                    period: "7~9월",
                    theme: "Technical Leadership & Culture",
                    weeks: [
                        { weekId: "y3q3-w1", weekLabel: "Week 1", focus: "Coding Culture", tasks: [{ text: "팀 내 코드 리뷰 가이드라인 제작 및 배포", done: false, tag: "Lead" }, { text: "PR(Pull Request) 템플릿 개선 및 자동화", done: false, tag: "DevOps" }] },
                        { weekId: "y3q3-w2", weekLabel: "Week 2", focus: "Architecture Standardization", tasks: [{ text: "사내 표준 MSA 아키텍처 블루프린트 작성", done: false, tag: "Arch" }, { text: "공통 라이브러리(Logging, Exception) 모듈화 및 배포", done: false, tag: "Code" }] },
                        { weekId: "y3q3-w3", weekLabel: "Week 3", focus: "Mentoring (1)", tasks: [{ text: "주니어 개발자 대상 1:1 멘토링 세션 시작", done: false, tag: "Lead" }, { text: "신규 입사자 온보딩 문서(Technical Onboarding) 최신화", done: false, tag: "Doc" }] },
                        { weekId: "y3q3-w4", weekLabel: "Week 4", focus: "Mentoring (2)", tasks: [{ text: "사내 스터디 그룹(SQLP, K8s) 개설 및 리딩", done: false, tag: "Lead" }, { text: "페어 프로그래밍 문화 전파", done: false, tag: "Culture" }] },
                        { weekId: "y3q3-w5", weekLabel: "Week 5", focus: "Tech Branding", tasks: [{ text: "외부 컨퍼런스(Deview, IfKakao 등) 발표 주제 선정", done: false, tag: "Brand" }, { text: "기술 블로그 기고 활성화 캠페인", done: false, tag: "Lead" }] },
                        { weekId: "y3q3-w6", weekLabel: "Week 6", focus: "Recruitment Support", tasks: [{ text: "기술 면접관 참여 및 면접 질문 리스트 고도화", done: false, tag: "Lead" }, { text: "좋은 개발자 채용을 위한 팀 브랜딩 고민", done: false, tag: "Lead" }] },
                        { weekId: "y3q3-w7", weekLabel: "Week 7", focus: "Communication", tasks: [{ text: "비개발 직군(기획, 현업) 대상 기술 설명회 개최", done: false, tag: "Comm" }, { text: "요구사항을 기술 언어로 번역하는 노하우 전수", done: false, tag: "Comm" }] },
                        { weekId: "y3q3-w8", weekLabel: "Week 8", focus: "Process Improvement", tasks: [{ text: "애자일/스크럼 프로세스 비효율 구간 개선", done: false, tag: "Manage" }, { text: "JIRA/Confluence 활용 가이드 최적화", done: false, tag: "Manage" }] },
                        { weekId: "y3q3-w9", weekLabel: "Week 9", focus: "Problem Solving", tasks: [{ text: "팀 내 고질적인 기술 부채(Legacy) 식별 및 상환 계획", done: false, tag: "Manage" }, { text: "반복되는 장애의 근본 원인 제거 프로젝트 리딩", done: false, tag: "Lead" }] },
                        { weekId: "y3q3-w10", weekLabel: "Week 10", focus: "Vision Alignment", tasks: [{ text: "회사의 비즈니스 목표와 기술 팀의 목표 일치시키기", done: false, tag: "Lead" }, { text: "CTO/리더급과 기술 로드맵 논의", done: false, tag: "Comm" }] },
                        { weekId: "y3q3-w11", weekLabel: "Week 11", focus: "Leadership Review", tasks: [{ text: "멘티들의 피드백 청취 및 리더십 회고", done: false, tag: "Review" }, { text: "차세대 리더로서의 강점/약점 분석", done: false, tag: "Review" }] },
                        { weekId: "y3q3-w12", weekLabel: "Week 12", focus: "Q3 회고", tasks: [{ text: "팀 문화 개선 성과 측정", done: false, tag: "Review" }, { text: "Q4 마지막 도약 준비", done: false, tag: "Plan" }] }
                    ]
                },
                {
                    qId: "Y3-Q4",
                    period: "10~12월",
                    theme: "The Next Level (Hybrid Architect)",
                    weeks: [
                        { weekId: "y3q4-w1", weekLabel: "Week 1", focus: "Final Portfolio", tasks: [{ text: "3년간의 프로젝트/기술/리더십 성과 총정리", done: false, tag: "Career" }, { text: "이력서 및 경력 기술서 최상급으로 업데이트", done: false, tag: "Career" }] },
                        { weekId: "y3q4-w2", weekLabel: "Week 2", focus: "Architecture Proposal", tasks: [{ text: "차세대 조기경보 시스템 'To-Be' 아키텍처 제안서 작성", done: false, tag: "Arch" }, { text: "클라우드 네이티브 + AI 융합 모델 제시", done: false, tag: "Arch" }] },
                        { weekId: "y3q4-w3", weekLabel: "Week 3", focus: "Biz Value Proof", tasks: [{ text: "기술 도입이 가져올 비용 절감 및 리스크 감소 효과 수치화", done: false, tag: "Biz" }, { text: "경영진 설득을 위한 비즈니스 언어 프레젠테이션 준비", done: false, tag: "Comm" }] },
                        { weekId: "y3q4-w4", weekLabel: "Week 4", focus: "Market Value Check", tasks: [{ text: "헤드헌터 또는 채용 플랫폼을 통해 시장 가치 확인", done: false, tag: "Career" }, { text: "글로벌 IB, 빅테크 기업 채용 공고 분석 (Gap Check)", done: false, tag: "Career" }] },
                        { weekId: "y3q4-w5", weekLabel: "Week 5", focus: "Negotiation Prep", tasks: [{ text: "성과 평가 및 연봉 협상을 위한 근거 자료 정리", done: false, tag: "Manage" }, { text: "대체 불가능한 인재로서의 포지셔닝 전략 수립", done: false, tag: "Mind" }] },
                        { weekId: "y3q4-w6", weekLabel: "Week 6", focus: "Legacy Handover", tasks: [{ text: "내가 없어도 시스템이 돌아가도록 문서화 완결", done: false, tag: "Doc" }, { text: "핵심 도메인 지식 후임자에게 전수 계획", done: false, tag: "Lead" }] },
                        { weekId: "y3q4-w7", weekLabel: "Week 7", focus: "New Tech Scouting", tasks: [{ text: "다음 3년을 이끌 새로운 기술 트렌드 탐색", done: false, tag: "Trend" }, { text: "Quantum Computing, Blockchain 등 미래 금융 기술 찍먹", done: false, tag: "Trend" }] },
                        { weekId: "y3q4-w8", weekLabel: "Week 8", focus: "Networking", tasks: [{ text: "금융 IT 전문가 네트워크 모임 참여", done: false, tag: "Network" }, { text: "타사 아키텍트들과의 교류", done: false, tag: "Network" }] },
                        { weekId: "y3q4-w9", weekLabel: "Week 9", focus: "Mindset Reset", tasks: [{ text: "초심으로 돌아가 개발의 즐거움 재확인", done: false, tag: "Mind" }, { text: "새로운 사이드 프로젝트 구상", done: false, tag: "Project" }] },
                        { weekId: "y3q4-w10", weekLabel: "Week 10", focus: "Grand Finale (1)", tasks: [{ text: "3년 로드맵 달성 축하 파티 (나에게 주는 보상)", done: false, "tag": "Life" }, { text: "함께 성장한 동료들에게 감사 표현", done: false, tag: "Life" }] },
                        { weekId: "y3q4-w11", weekLabel: "Week 11", focus: "Grand Finale (2)", tasks: [{ text: "다음 5년의 비전 수립 (CTO? 창업?)", done: false, tag: "Plan" }, { text: "장기적인 인생 목표 점검", done: false, tag: "Life" }] },
                        { weekId: "y3q4-w12", weekLabel: "Week 12", focus: "End of Roadmap", tasks: [{ text: "You represent the Future of Banking Tech.", done: false, tag: "Success" }, { text: "새로운 시작 준비", done: false, tag: "Start" }] }
                    ]
                }
            ]
        }
    ]
};
