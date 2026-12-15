<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * UI profesional §4.3 — metadatos de descripción en cabecera de proceso (GEN-07).
 */
return new class extends Migration
{
    public function up(): void
    {
        if (! Schema::hasTable('pq_menus')) {
            return;
        }

        Schema::table('pq_menus', function (Blueprint $table): void {
            if (! Schema::hasColumn('pq_menus', 'descripcion')) {
                $table->string('descripcion', 512)->nullable();
            }
            if (! Schema::hasColumn('pq_menus', 'description_key')) {
                $table->string('description_key', 128)->nullable();
            }
        });
    }

    public function down(): void
    {
        if (! Schema::hasTable('pq_menus')) {
            return;
        }

        Schema::table('pq_menus', function (Blueprint $table): void {
            if (Schema::hasColumn('pq_menus', 'description_key')) {
                $table->dropColumn('description_key');
            }
            if (Schema::hasColumn('pq_menus', 'descripcion')) {
                $table->dropColumn('descripcion');
            }
        });
    }
};