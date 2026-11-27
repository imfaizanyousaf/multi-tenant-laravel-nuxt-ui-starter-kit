# App/Queries guidelines

- Queries own read-only database access. Code that only reads is not an action.
- Queries live in a flat `app/Queries` directory and are named after the page or data they return, ending in `Query`: `UserListQuery`, `CommitPageQuery`.
- Queries expose a `get()` method with an explicit return type. They do not use `handle()`.
- Queries are `final readonly` classes. Inject dependencies through the constructor with private properties.
- Create new query classes directly in `app/Queries`, following the naming and method rules above.
- Queries never authorize or validate anything: authorization belongs to policies/form requests, and request interpretation belongs to form requests.
- Queries never write to the database or dispatch side effects.
- Sort columns, directions, and filter values are allowlisted. `per_page` is bounded. Default ordering is deterministic and includes a unique tie-breaker such as `id`.
- Return the shape the caller needs: a paginator, collection, or page-shaped array. Do not leak response-only fields into models.
- Cache derived inputs with a TTL when they are expensive; never cache viewer-sensitive result sets without the viewer identity and an invalidation path.
- `tests/Unit/ArchTest.php` enforces the naming and method rules.

@boostsnippet('Example query class', 'php')
<?php

declare(strict_types=1);

namespace App\Queries;

use App\Models\User;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;

final readonly class UserListQuery
{
    public function get(int $perPage = 10): LengthAwarePaginator
    {
        return User::query()
            ->orderByDesc('created_at')
            ->orderByDesc('id')
            ->paginate($perPage);
    }
}
@endboostsnippet
