<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ProductController;

// Главная страница со списком товаров
Route::get('/', [ProductController::class, 'index'])->name('home');

// Статичные страницы (просто отображаем шаблоны)
Route::view('/contacts', 'contacts')->name('contacts');
Route::view('/register', 'register')->name('register');
Route::view('/basket', 'basket')->name('basket');
