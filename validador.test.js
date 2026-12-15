const { esCodigoPacienteValido } = require('./validador');

describe('Validación de identificador de paciente', () => {
  test('acepta un formato válido PAT-123456', () => {
    expect(esCodigoPacienteValido('PAT-123456')).toBe(true);
  });

  test('rechaza un formato sin guion o con menos dígitos', () => {
    expect(esCodigoPacienteValido('PAT12345')).toBe(false);
  });

  test('rechaza valores nulos, indefinidos o vacíos', () => {
    expect(esCodigoPacienteValido(null)).toBe(false);
    expect(esCodigoPacienteValido(undefined)).toBe(false);
    expect(esCodigoPacienteValido('')).toBe(false);
  });

  test('rechaza códigos con espacios al inicio, al final o en medio', () => {
    expect(esCodigoPacienteValido(' PAT-123456')).toBe(false);
    expect(esCodigoPacienteValido('PAT-123456 ')).toBe(false);
    expect(esCodigoPacienteValido('PAT-123 456')).toBe(false);
  });

  test('rechaza prefijos en minúsculas o mezclados', () => {
    expect(esCodigoPacienteValido('pat-123456')).toBe(false);
    expect(esCodigoPacienteValido('Pat-123456')).toBe(false);
  });
});