import 'package:flutter_test/flutter_test.dart';
import 'package:partes_atencion_mobile/features/partes/mappers/kardex_mappers.dart';

void main() {
  test('detalle incluye asistente y tipo de tarea', () {
    final lines = consultaDetalladaDetailLines({
      'asistenteNombre': 'Ana Pérez',
      'tipoTareaDescripcion': 'Consultoría',
      'duracionMinutos': 30,
      'observacion': 'Reunión con cliente',
    });

    expect(lines, contains('Asistente: Ana Pérez'));
    expect(lines, contains('Tipo de tarea: Consultoría'));
  });

  test('detalle usa fallback de código cuando falta descripción', () {
    final lines = consultaDetalladaDetailLines({
      'usuarioCode': 'USR-01',
      'tipoTareaCode': 'TIP-02',
    });

    expect(lines, contains('Asistente: USR-01'));
    expect(lines, contains('Tipo de tarea: TIP-02'));
  });
}
