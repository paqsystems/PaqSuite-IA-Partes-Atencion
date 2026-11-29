import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:partes_atencion_mobile/features/partes/widgets/partes_catalog_dropdown.dart';

void main() {
  testWidgets('catálogo habilita escritura y filtrado', (tester) async {
    await tester.pumpWidget(
      MaterialApp(
        home: Scaffold(
          body: PartesCatalogDropdown(
            label: 'Cliente',
            items: const [
              {'id': 1, 'code': 'ACME', 'nombre': 'Acme'},
              {'id': 2, 'code': 'BETA', 'nombre': 'Beta'},
            ],
            value: null,
            onChanged: (_) {},
          ),
        ),
      ),
    );

    final dropdown = tester.widget<DropdownMenu<int>>(
      find.byType(DropdownMenu<int>),
    );
    expect(dropdown.enableFilter, isTrue);
    expect(dropdown.enableSearch, isTrue);
    expect(dropdown.dropdownMenuEntries, hasLength(2));
  });
}
