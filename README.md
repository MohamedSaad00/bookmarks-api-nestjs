# Bookmarks API — NestJS

A modular REST API for saving and managing bookmarks, built with **NestJS 11**, MongoDB, and Passport JWT — with declarative role-based authorisation via custom guards and decorators.

## Endpoints

### Auth — `/auth`
| Method | Path | Purpose |
|---|---|---|
| `POST` | `/register` | Create an account |
| `POST` | `/login` | Authenticate, receive a JWT |

### Bookmarks — `/bookmarks` *(all routes require a valid JWT)*
| Method | Path | Role | Purpose |
|---|---|---|---|
| `POST` | `/` | user | Create a bookmark |
| `GET` | `/` | **admin** | List every bookmark |
| `GET` | `/:id` | user | Fetch one bookmark |
| `PUT` | `/:id` | user | Update a bookmark |
| `DELETE` | `/:id` | user | Delete a bookmark |

### Users — `/users`
| Method | Path | Purpose |
|---|---|---|
| `GET` | `/` | List users |
| `GET` | `/:id` | Fetch one user |
| `POST` | `/` | Create a user |
| `DELETE` | `/:id` | Delete a user |
| `GET` | `/:id/bookmarks` | That user's bookmarks |

## Authorisation model

Two guards stack on the controller:

```ts
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('bookmarks')
export class BookmarksController {

  @Roles('admin')
  @Get()
  findAll() { ... }
}
```

- `JwtAuthGuard` extends Passport's JWT strategy — rejects anything without a valid token
- `RolesGuard` reads the metadata written by the `@Roles()` decorator and compares it against `user.role`
- Routes without `@Roles()` are open to any authenticated user

Adding a privileged route is a one-line decorator, not a branch inside the handler.

## Architecture

```
src/
├── main.ts                 bootstrap + global ValidationPipe
├── app.module.ts           wires Users, Bookmarks, Auth, Mongoose
├── auth/
│   ├── auth.service.ts     registration, login, token issuing
│   ├── jwt.strategy.ts     Passport JWT strategy
│   ├── jwt.guard.ts        authentication guard
│   ├── roles.guard.ts      authorisation guard
│   ├── roles.decorator.ts  @Roles() metadata decorator
│   └── dto/                LoginDto, RegisterDto
├── bookmarks/
│   ├── bookmarks.controller.ts
│   ├── bookmarks.service.ts
│   ├── Schema/bookmarkSchema.ts
│   └── dto/                Create / Update DTOs
└── users/
    ├── users.controller.ts
    ├── users.service.ts
    └── Schema/userSchema.ts
```

Each feature is a self-contained Nest module — schema, DTOs, service, controller — so features can be added or removed without touching the others.

## Validation

A global `ValidationPipe` validates every incoming body against its DTO using `class-validator` decorators, so controllers receive data that is already known-good.

## Tech stack

NestJS 11 · TypeScript · MongoDB · Mongoose · Passport JWT · bcrypt · class-validator · class-transformer · Jest

## Running locally

**Prerequisites:** Node.js 18+ and a MongoDB instance.

```bash
git clone https://github.com/MohamedSaad00/bookmarks-api-nestjs.git
cd bookmarks-api-nestjs
npm install
cp .env.example .env
npm run start:dev
```

Falls back to `mongodb://localhost:27017/nestdb` when `MONGO_URI` is unset.

## Tests

```bash
npm run test        # unit
npm run test:e2e    # end-to-end
npm run test:cov    # coverage
```

## Author

**Mohamed Saad** — [GitHub](https://github.com/MohamedSaad00)
