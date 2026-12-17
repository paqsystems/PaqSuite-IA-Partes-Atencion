<?php

namespace App\Http\Controllers\Api\V1\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use PaqSuite\LaravelCore\Http\Responses\ApiResponse;
use PaqSuite\LaravelCore\Http\Responses\PaqSuiteEnvelopeCatalog;
use PaqSuite\LaravelCore\Security\EmpresaAdminRepository;
use PaqSuite\LaravelCore\Security\EmpresaThemeCatalog;

/**
 * Consulta/edición empresas (GEN-06). MONO: sin alta/baja — solo `update`.
 * Persistencia canónica `paqsuite.*` (IAT-79).
 */
final class EmpresasController extends Controller
{
    public function __construct(
        private readonly EmpresaAdminRepository $empresaAdminRepository
    ) {
    }

    public function index(): JsonResponse
    {
        return ApiResponse::success([
            'items' => $this->mapItemsForApi($this->empresaAdminRepository->listAll()),
        ]);
    }

    public function show(int $id): JsonResponse
    {
        $item = $this->empresaAdminRepository->findById($id);
        if ($item === null) {
            return ApiResponse::errorFromCatalog(PaqSuiteEnvelopeCatalog::RESOURCE_NOT_FOUND);
        }

        return ApiResponse::success([
            'item' => $this->mapItemForApi($item),
        ]);
    }

    public function update(Request $request, int $id): JsonResponse
    {
        $validator = Validator::make($request->all(), [
            'nombreEmpresa' => ['sometimes', 'string', 'max:255'],
            'habilitada' => ['sometimes', 'boolean'],
            'theme' => ['sometimes', 'nullable', 'string'],
        ]);

        if ($validator->fails()) {
            return ApiResponse::errorFromCatalog(
                PaqSuiteEnvelopeCatalog::VALIDATION_FAILED,
                ['errors' => $validator->errors()->toArray()]
            );
        }

        $data = $validator->validated();
        if (array_key_exists('theme', $data)) {
            $data['theme'] = EmpresaThemeCatalog::toPersistedTheme(
                $data['theme'] !== null && (string) $data['theme'] !== '' ? (string) $data['theme'] : null
            );
        }

        $item = $this->empresaAdminRepository->update($id, $data);
        if ($item === null) {
            return ApiResponse::errorFromCatalog(PaqSuiteEnvelopeCatalog::RESOURCE_NOT_FOUND);
        }

        return ApiResponse::success([
            'item' => $this->mapItemForApi($item),
        ]);
    }

    /**
     * @param  array<string, mixed>  $item
     * @return array<string, mixed>
     */
    private function mapItemForApi(array $item): array
    {
        if (array_key_exists('theme', $item)) {
            $item['theme'] = EmpresaThemeCatalog::normalize(
                $item['theme'] !== null ? (string) $item['theme'] : null
            );
        }

        return $item;
    }

    /**
     * @param  list<array<string, mixed>>  $items
     * @return list<array<string, mixed>>
     */
    private function mapItemsForApi(array $items): array
    {
        return array_map(fn (array $item): array => $this->mapItemForApi($item), $items);
    }
}