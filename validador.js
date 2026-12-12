function esCodigoPacienteValido(codigo) {
  return /^PAT-\d{6}$/.test(codigo);
}

module.exports = { esCodigoPacienteValido };