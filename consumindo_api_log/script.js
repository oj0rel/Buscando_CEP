async function buscarCep(cep) {
  console.log(`----- BUSCANDO DADOS PARA O CEP: ${cep} -----`);

  try {
    const url = `https://viacep.com.br/ws/${cep}/json/`;
    const response = await fetch(url);
    const data = await response.json();

    if (data.error) {
      console.error("O CEP está incorreto ou é inválido.");
      return;
    }

    console.log("ENDEREÇO ENCONTRADO");
    console.log("CEP: ", data.cep);
    console.log("Logradouro: ", data.logradouro);
    console.log("Bairro: ", data.bairro);
    console.log("Estado (UF): ", data.localidade);
    console.log("DDD: ", data.ddd);


  } catch (error) {
    console.error("Houve um erro ao tentar buscar o CEP. ", error);
  }
}

buscarCep('22451240');