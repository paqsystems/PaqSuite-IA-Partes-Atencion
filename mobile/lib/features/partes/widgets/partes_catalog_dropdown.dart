import 'package:flutter/material.dart';

import 'catalog_dropdown.dart';

String catalogItemLabel(
  Map<String, dynamic> item, {
  String descriptionKey = 'nombre',
}) {
  final code = item['code']?.toString() ?? '';
  final desc = item[descriptionKey] ?? item['descripcion'] ?? item['nombre'] ?? '';
  final text = '$code — $desc'.trim();
  if (text == '—' || text.isEmpty) {
    return desc.toString().isNotEmpty ? desc.toString() : '—';
  }
  return text;
}

class PartesCatalogDropdown extends StatelessWidget {
  const PartesCatalogDropdown({
    super.key,
    required this.label,
    required this.items,
    required this.value,
    required this.onChanged,
    this.hint,
    this.enabled = true,
    this.descriptionKey = 'nombre',
  });

  final String label;
  final List<Map<String, dynamic>> items;
  final int? value;
  final ValueChanged<int?> onChanged;
  final String? hint;
  final bool enabled;
  final String descriptionKey;

  @override
  Widget build(BuildContext context) {
    final entries = <DropdownMenuEntry<int>>[];
    final seen = <int>{};
    for (final item in items) {
      final id = catalogItemId(item);
      if (id == null || !seen.add(id)) continue;
      entries.add(
        DropdownMenuEntry<int>(
          value: id,
          label: catalogItemLabel(item, descriptionKey: descriptionKey),
        ),
      );
    }

    return DropdownMenu<int>(
      key: ValueKey('$label-${entries.map((entry) => entry.value).join(',')}'),
      initialSelection: value,
      enabled: enabled,
      expandedInsets: EdgeInsets.zero,
      label: Text(label),
      hintText: hint,
      enableFilter: true,
      enableSearch: true,
      requestFocusOnTap: true,
      dropdownMenuEntries: entries,
      onSelected: enabled ? onChanged : null,
    );
  }
}