<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\GameController;
use App\Http\Controllers\ProgressController;
use App\Http\Controllers\ContentController;
use App\Http\Controllers\MessageController;
use App\Http\Controllers\Admin\UserController;
use App\Http\Controllers\Admin\ContentController as AdminContentController;
use App\Http\Controllers\Admin\MediaUploadController;
use App\Http\Controllers\Admin\DashboardController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "api" middleware group. Make something great!
|
*/

// Public routes
Route::post('/auth/register', [AuthController::class, 'register']);
Route::post('/auth/login', [AuthController::class, 'login']);

// Message routes (public - tidak perlu login)
Route::post('/messages', [MessageController::class, 'store']);
Route::get('/messages', [MessageController::class, 'index']);

// Public content routes (untuk preview sebelum login)
Route::get('/contents', [ContentController::class, 'index']);
Route::get('/contents/{id}', [ContentController::class, 'show']);
Route::get('/contents/type/{type}', [ContentController::class, 'byType']);
Route::get('/contents/level/{level}', [ContentController::class, 'byLevel']);

// Protected routes
Route::middleware('auth:sanctum')->group(function () {
    // Auth endpoints
    Route::get('/auth/user', [AuthController::class, 'user']);
    Route::post('/auth/logout', [AuthController::class, 'logout']);

    // Game endpoints
    Route::get('/games', [GameController::class, 'index']);
    Route::get('/games/{level}/{type}', [GameController::class, 'show']);
    Route::post('/games/progress', [GameController::class, 'store']);
    Route::get('/games/history', [GameController::class, 'history']);
    Route::get('/games/leaderboard', [GameController::class, 'leaderboard']);

    // Progress endpoints
    Route::get('/progress', [ProgressController::class, 'index']);
    Route::get('/progress/dashboard', [ProgressController::class, 'dashboard']);
    Route::get('/progress/type/{type}', [ProgressController::class, 'byType']);

    // Admin routes (only for admin role)
    Route::middleware('admin')->prefix('admin')->group(function () {
        // Dashboard
        Route::get('/dashboard', [DashboardController::class, 'index']);
        Route::get('/leaderboard', [DashboardController::class, 'leaderboard']);

        // User management
        Route::get('/users', [UserController::class, 'index']);
        Route::get('/users/statistics', [UserController::class, 'statistics']);
        Route::get('/users/{id}', [UserController::class, 'show']);
        Route::post('/users', [UserController::class, 'store']);
        Route::put('/users/{id}', [UserController::class, 'update']);
        Route::delete('/users/{id}', [UserController::class, 'destroy']);

        // Content management
        Route::get('/contents', [AdminContentController::class, 'index']);
        Route::get('/contents/statistics', [AdminContentController::class, 'statistics']);
        Route::get('/contents/{id}', [AdminContentController::class, 'show']);
        Route::post('/contents', [AdminContentController::class, 'store']);
        Route::put('/contents/{id}', [AdminContentController::class, 'update']);
        Route::delete('/contents/{id}', [AdminContentController::class, 'destroy']);

        // Media management
        Route::get('/media', [MediaUploadController::class, 'index']);
        Route::get('/media/statistics', [MediaUploadController::class, 'statistics']);
        Route::post('/media/upload', [MediaUploadController::class, 'upload']);
        Route::delete('/media/{id}', [MediaUploadController::class, 'destroy']);
    });
});
