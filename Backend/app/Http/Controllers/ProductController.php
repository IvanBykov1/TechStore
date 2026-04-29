<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Illuminate\Http\Request;

class ProductController extends Controller
{
    /**
     * Показ главной страницы с товарами
     */
    public function index()
    {
        // Извлекаем все товары из базы данных
        $products = Product::all();

        // Отправляем данные в шаблон resources/views/index.blade.php
        return view('index', compact('products'));
    }

    /**
     * API метод для получения JSON (если нужно для JS поиска)
     */
    public function getApiProducts()
    {
        return response()->json(Product::all());
    }
}
