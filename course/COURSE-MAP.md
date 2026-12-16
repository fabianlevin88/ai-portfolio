# Course map

Modules 0 to 4, 6, 12 and 13 are fully planned. The remaining modules are listed at module level and will be expanded as we reach them.

Every class teaches one concept in depth and applies it to the **Eval Lab** project (`02-eval-lab/`) whenever possible.

## Module 0: The craft (3 classes)

| Class | Title |
|---|---|
| 0.1 | Git as a team tool |
| 0.2 | HTTP from the inside |
| 0.3 | JSON, data formats and contracts |

## Module 1: Programming foundations with TypeScript (31 classes)

From the most basic idea (how a program runs) to advanced type-level programming. Capstone: a typed grader library that the Eval Lab will use.

### Part A: The language core

| Class | Title |
|---|---|
| 1.1 | How programs run: runtimes, compilers, JavaScript vs TypeScript, `tsconfig` |
| 1.2 | Values, variables, primitive types and type inference |
| 1.3 | Operators, control flow, truthiness and equality pitfalls |
| 1.4 | Functions: parameters, return types, arrow functions, defaults and rest |
| 1.5 | Scope, closures and hoisting |
| 1.6 | Objects and arrays: destructuring, spread, immutability, `map`/`filter`/`reduce` |
| 1.7 | The type system basics: annotations, unions, literals, aliases and interfaces |
| 1.8 | Narrowing, type guards, discriminated unions and exhaustiveness |
| 1.9 | `null`, `undefined`, optional chaining and strict null checks |
| 1.10 | Errors: `throw`, `try/catch`, custom errors and the Result pattern |
| 1.11 | Modules: `import`/`export`, ESM vs CommonJS, project structure |

### Part B: Objects, generics and the type system in depth

| Class | Title |
|---|---|
| 1.12 | Classes and object-oriented design: encapsulation, inheritance vs composition |
| 1.13 | `this`, prototypes and how JavaScript objects really work |
| 1.14 | Generics I: generic functions and constraints |
| 1.15 | Generics II: generic types, defaults, `keyof` and indexed access |
| 1.16 | Utility types: `Partial`, `Pick`, `Omit`, `Record`, `ReturnType` and friends |
| 1.17 | Mapped types, conditional types, `infer` and template literal types |
| 1.18 | `unknown` vs `any`, assertions, `satisfies`, and when *not* to be clever with types |
| 1.19 | Compile time vs runtime: why TypeScript types are not validation |

### Part C: Runtime behavior and asynchrony

| Class | Title |
|---|---|
| 1.20 | Iterators, generators, `Map`, `Set`, `WeakMap` and `Symbol` |
| 1.21 | Asynchrony I: callbacks and promises |
| 1.22 | Asynchrony II: `async/await`, `Promise.all`/`allSettled`/`race`, cancellation |
| 1.23 | The event loop: microtasks vs macrotasks |

### Part D: Engineering skills

| Class | Title |
|---|---|
| 1.24 | Functional techniques: pure functions, composition, immutability |
| 1.25 | Data structures and algorithms essentials: Big-O, hash maps, stacks, queues, sorting, recursion |
| 1.26 | Design principles: SOLID, coupling and cohesion, the cost of abstraction |
| 1.27 | Design patterns: a first look (the deep dive is Module 6) |
| 1.28 | Testing as a design tool: Vitest and TDD katas |
| 1.29 | Debugging and tooling: debugger, source maps, ESLint, Prettier |
| 1.30 | Performance and memory basics: profiling, garbage collection, common leaks |
| 1.31 | Capstone: a typed grader library (`packages/graders`) |

## Module 2: Node.js runtime (5 classes)

| Class | Title |
|---|---|
| 2.1 | The Node runtime and the npm ecosystem |
| 2.2 | Files, streams and buffers |
| 2.3 | Processes, environment variables and signals |
| 2.4 | The event loop in Node (libuv) and what blocks it |
| 2.5 | Applied: a command-line eval runner |

## Module 3: Backend (20 classes)

| Class | Title |
|---|---|
| 3.1 | Anatomy of an HTTP server (plain `node:http`) |
| 3.2 | Choosing a framework and structuring the project |
| 3.3 | Routing and REST resource design |
| 3.4 | Request validation with schemas |
| 3.5 | Error handling strategy and error responses |
| 3.6 | Configuration, environments and secrets |
| 3.7 | Layered architecture and dependency injection |
| 3.8 | Structured logging and correlation IDs |
| 3.9 | Unit testing |
| 3.10 | HTTP integration testing |
| 3.11 | Test doubles and where to mock |
| 3.12 | Authentication basics |
| 3.13 | Authorization and ownership |
| 3.14 | Pagination, filtering and sorting |
| 3.15 | Idempotency and retries |
| 3.16 | Rate limiting and abuse protection |
| 3.17 | API documentation and versioning |
| 3.18 | Health checks and graceful shutdown |
| 3.19 | API security basics |
| 3.20 | Capstone: the Eval Lab API skeleton (with an in-memory store) |

The store stays in memory until Module 5, so the code is organised around a repository layer that we swap for PostgreSQL later.

## Module 4: Containers with Docker (9 classes)

| Class | Title |
|---|---|
| 4.1 | Containers vs virtual machines: namespaces and cgroups |
| 4.2 | Images, layers and the Dockerfile basics |
| 4.3 | Writing a good Dockerfile: multi-stage builds, caching, non-root users, `.dockerignore` |
| 4.4 | Networking and volumes |
| 4.5 | Docker Compose: a multi-service local environment |
| 4.6 | Container security and image scanning |
| 4.7 | Registries, tagging and versioning images |
| 4.8 | Debugging containers: logs, exec, resource limits |
| 4.9 | Applied: containerize the Eval Lab API with its dependencies |

## Module 5: Data (to be expanded)

Relational modeling, SQL in depth, migrations, transactions, indexes and query plans, PostgreSQL running in Docker.

## Module 6: Software design and design patterns (20 classes)

### Part A: Foundations and classic patterns

| Class | Title |
|---|---|
| 6.1 | Why patterns exist, how to read one, and common anti-patterns |
| 6.2 | Creational I: Factory and Abstract Factory |
| 6.3 | Creational II: Builder |
| 6.4 | Creational III: Singleton and why it is dangerous; dependency injection containers |
| 6.5 | Structural I: Adapter and Facade |
| 6.6 | Structural II: Decorator and Proxy |
| 6.7 | Structural III: Composite |
| 6.8 | Behavioral I: Strategy |
| 6.9 | Behavioral II: Observer and event emitters |
| 6.10 | Behavioral III: Command |
| 6.11 | Behavioral IV: State and state machines |
| 6.12 | Behavioral V: Chain of responsibility and middleware |
| 6.13 | Template method vs composition |

### Part B: Architectural and distributed patterns

| Class | Title |
|---|---|
| 6.14 | Layered, hexagonal (ports and adapters) and clean architecture |
| 6.15 | Repository and Unit of Work |
| 6.16 | Domain-driven design essentials |
| 6.17 | Event-driven architecture, CQRS and event sourcing (introduction) |
| 6.18 | Resilience patterns: retry, timeout, circuit breaker, bulkhead |
| 6.19 | Distributed patterns: saga, outbox, idempotent consumer |
| 6.20 | Capstone: refactor the Eval Lab with patterns, documented in ADRs |

## Module 7: Working with LLMs (to be expanded)

Claude API in depth, tool use, structured output, graders, LLM-as-judge, cost and latency.

## Module 8: Asynchronous processing (to be expanded)

Queues, Redis, retries, idempotency, rate limits.

## Module 9: Frontend (to be expanded)

Next.js with TypeScript, data fetching, forms, authentication.

## Module 10: Performance and observability (to be expanded)

Metrics, Prometheus, Grafana, load testing with k6.

## Module 11: Data analysis (to be expanded)

Python, pandas, applied statistics, regressions and flaky tests.

## Module 12: AWS (15 classes)

| Class | Title |
|---|---|
| 12.1 | Cloud fundamentals: regions, availability zones, shared responsibility |
| 12.2 | IAM: users, roles, policies and least privilege |
| 12.3 | Networking: VPC, subnets, security groups |
| 12.4 | Compute: EC2, ECS with Fargate, Lambda |
| 12.5 | Storage: S3 |
| 12.6 | Databases: RDS and DynamoDB |
| 12.7 | Messaging: SQS, SNS and EventBridge |
| 12.8 | API Gateway, serverless patterns and Step Functions |
| 12.9 | Observability: CloudWatch and X-Ray |
| 12.10 | Secrets and configuration: Secrets Manager, Parameter Store, KMS |
| 12.11 | Infrastructure as code (Terraform) |
| 12.12 | Cost management and budgets |
| 12.13 | Claude on AWS: Amazon Bedrock |
| 12.14 | The AWS Well-Architected Framework |
| 12.15 | Capstone: deploy the Eval Lab on AWS |

Aligned with the AWS Certified Cloud Practitioner and Developer Associate exams (optional certifications).

## Module 13: Kubernetes (14 classes)

| Class | Title |
|---|---|
| 13.1 | Why orchestration exists; cluster architecture (control plane and nodes) |
| 13.2 | Pods, ReplicaSets and Deployments |
| 13.3 | Services, networking and Ingress |
| 13.4 | ConfigMaps and Secrets |
| 13.5 | Storage: volumes, PersistentVolumeClaims and StatefulSets |
| 13.6 | Probes, resource requests and limits, autoscaling |
| 13.7 | Scheduling: taints, tolerations and affinity |
| 13.8 | RBAC and cluster security |
| 13.9 | Packaging with Helm and Kustomize |
| 13.10 | Observability on Kubernetes with Prometheus and Grafana |
| 13.11 | Rollouts, rollbacks and deployment strategies |
| 13.12 | Local clusters (kind) and managed clusters (EKS) |
| 13.13 | Debugging: `kubectl`, logs, events and common failures |
| 13.14 | Capstone: run the Eval Lab on Kubernetes |

Aligned with the CKAD exam (optional certification).

## Module 14: Delivery (to be expanded)

CI/CD, deployment pipelines, MCP server, documentation, postmortem, demo.

The Claude Certified Architect (CCA-F) topics are woven into Modules 7, 8 and 14.
