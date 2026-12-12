const { esCodigoPacienteValido } = require('./validador');

describe('Validación de identificador de paciente', () => {
  test('acepta un formato válido PAT-123456', () => {
    expect(esCodigoPacienteValido('PAT-123456')).toBe(true);
  });

  test('rechaza un formato sin guion o con menos dígitos', () => {
    expect(esCodigoPacienteValido('PAT12345')).toBe(false);
  });
});