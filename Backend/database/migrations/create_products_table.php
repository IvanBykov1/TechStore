<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
    {
        Schema::create('products', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->text('specs')->nullable();
            $table->decimal('price', 10, 2);
            $table->string('image_url')->default('https://placeholder.com');
            $table->string('category')->nullable();
            $table->timestamps(); // Создает колонки created_at и updated_at
        });
    }

    public function down()
    {
        Schema::dropIfExists('products');
    }
};
