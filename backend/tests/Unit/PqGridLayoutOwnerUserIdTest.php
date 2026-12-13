<?php

namespace Tests\Unit;

use App\Models\PqGridLayout;
use PHPUnit\Framework\TestCase;

final class PqGridLayoutOwnerUserIdTest extends TestCase
{
    public function test_owner_user_id_prefiere_created_by_sobre_user_id(): void
    {
        $layout = new PqGridLayout();
        $layout->forceFill([
            'user_id' => 0,
            'created_by_user_id' => 42,
        ]);

        $this->assertSame(42, $layout->ownerUserId());
    }

    public function test_owner_user_id_usa_user_id_si_no_hay_created_by(): void
    {
        $layout = new PqGridLayout();
        $layout->forceFill([
            'user_id' => 7,
        ]);

        $this->assertSame(7, $layout->ownerUserId());
    }
}