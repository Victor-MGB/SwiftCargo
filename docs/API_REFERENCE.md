# SwiftCargo API Reference

Base URL (local dev): `http://localhost:5000/api`

All authenticated requests need `Authorization: Bearer <token>` header. Token is returned from `/auth/login` or `/auth/register`.

## Auth
| Method | Route | Access | Notes |
|---|---|---|---|
| POST | `/auth/register` | Public | Creates a client account |
| POST | `/auth/login` | Public | Returns JWT + user object |
| GET | `/auth/me` | Logged in | Returns current user |

## Products (storefront)
| Method | Route | Access |
|---|---|---|
| GET | `/products` | Public — available items only |
| GET | `/products/:id` | Public |
| GET | `/admin/products` | Admin — includes hidden items |
| POST | `/admin/products` | Admin — multipart form with `image` file field |
| PUT | `/admin/products/:id` | Admin |
| DELETE | `/admin/products/:id` | Admin |

## Orders (registered client)
| Method | Route | Access |
|---|---|---|
| POST | `/orders/checkout` | Client — creates order from cart items |
| GET | `/orders/mine` | Client — their own orders |
| POST | `/orders/:orderId/payment-proof` | Client — multipart form with `proof` file field |

## Orders (admin)
| Method | Route | Access |
|---|---|---|
| GET | `/admin/orders?status=` | Admin — all orders, optional status filter |
| GET | `/admin/orders/:id` | Admin — full detail incl. location history + proofs |
| POST | `/admin/orders/guest` | Admin — creates a guest order |
| PUT | `/admin/orders/:id/status` | Admin — updates lifecycle status |

## Tracking (public)
| Method | Route | Access |
|---|---|---|
| GET | `/track/:code` | Public — returns approved-only status + location |

## Location / map updates (admin)
| Method | Route | Access |
|---|---|---|
| GET | `/admin/orders/:orderId/locations` | Admin — full history incl. pending |
| POST | `/admin/orders/:orderId/location` | Admin — proposes new pending location |
| PUT | `/admin/locations/:id/approve` | Admin — approves a pending location |
| DELETE | `/admin/locations/:id` | Admin — discards a pending (unapproved) location |

## Payment proofs (admin review)
| Method | Route | Access |
|---|---|---|
| GET | `/admin/payment-proofs?status=` | Admin |
| PUT | `/admin/payment-proofs/:id/review` | Admin — body `{ status: "approved" \| "rejected" }` |

## Notifications
| Method | Route | Access |
|---|---|---|
| GET | `/notifications` | Logged in — last 50 + unread count |
| PUT | `/notifications/:id/read` | Logged in |
| PUT | `/notifications/read-all` | Logged in |

## Admin dashboard / clients
| Method | Route | Access |
|---|---|---|
| GET | `/admin/dashboard-stats` | Admin |
| GET | `/admin/clients` | Admin — all registered clients + order counts |
| GET | `/admin/clients/:id` | Admin — one client's full order history |

---

## Order status lifecycle

```
pending_approval → awaiting_payment → paid_pending_confirmation → approved → in_transit → delivered
                                    ↘ rejected (can happen from most early states)
```

`isOrderApproved` on the Order model flips to `true` only when status becomes `approved`. The public `/track/:code` endpoint hides the real status and shows `pending_approval` to outsiders until that flag is true.

## Location approval flow

1. Admin calls `POST /admin/orders/:orderId/location` → creates a `LocationUpdate` with `isApproved: false`.
2. Client/public tracking never sees this — `/track/:code` only returns the latest `LocationUpdate` where `isApproved: true`.
3. Admin calls `PUT /admin/locations/:id/approve` → sets `isApproved: true`, `approvedAt: now`, and fires an in-app notification to the client if the order has one attached.
