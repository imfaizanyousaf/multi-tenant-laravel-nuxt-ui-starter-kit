<?php

declare(strict_types=1);

use Illuminate\Support\Facades\Route;

test('renders the error page for common HTTP error statuses', function (int $status): void {
    Route::get("/__test-error-{$status}", fn () => abort($status));

    $response = $this->withHeader('X-Inertia', 'true')->get("/__test-error-{$status}");

    $response->assertStatus($status)
        ->assertHeader('X-Inertia', 'true')
        ->assertJsonPath('component', 'Error')
        ->assertJsonPath('props.status', $status);
})->with([400, 401, 403, 404, 419, 429, 500, 502, 503, 504]);

test('renders the error page for a 500 response when debugging is disabled', function (): void {
    config()->set('app.debug', false);
    Route::get('/__server-error', fn () => abort(500));

    $response = $this->withHeader('X-Inertia', 'true')->get('/__server-error');

    $response->assertServerError()
        ->assertHeader('X-Inertia', 'true')
        ->assertJsonPath('component', 'Error')
        ->assertJsonPath('props.status', 500);
});

test('renders the error page when debugging is enabled', function (): void {
    config()->set('app.debug', true);

    $response = $this->withHeader('X-Inertia', 'true')->get('/missing-page');

    $response->assertNotFound()
        ->assertHeader('X-Inertia', 'true')
        ->assertJsonPath('component', 'Error')
        ->assertJsonPath('props.status', 404);
});

test('leaves redirect responses intact when debugging is disabled', function (): void {
    config()->set('app.debug', false);

    $response = $this->get('/dashboard');

    $response->assertRedirect(route('login'));
});
