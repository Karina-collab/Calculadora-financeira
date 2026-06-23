
const botaoAdicionar = document.getElementById('adicionar');
const inputValor = document.getElementById('valor')
const inputRenda = document.getElementById('renda')
const selectGasto = document.getElementById('categoria')
const divLista = document.getElementById('lista')
const botaoCalcular = document.getElementById('calcular')
const divResultado = document.getElementById('resultado')
 

const gastos = [];

const dadosSalvos = localStorage.getItem('gastos');

if (dadosSalvos) {
  const arrayRecuperado = JSON.parse(dadosSalvos);
  arrayRecuperado.forEach(item => {
  gastos.push(item);
  renderizarItem(item);

});
}

function adicionar(){
  const lerValor = inputValor.value;
  const lerSelect = selectGasto.value;
  
   if (!lerValor || lerValor <= 0){
  alert('Por favor, digite um valor válido e maior que zero!')
  return
  }


const duplicata = gastos.find(g => g.categoria === lerSelect && g.valor === Number(lerValor))

if (duplicata) {
  alert('Dados repetidos, escolha uma nova categoria e valor!')
  return
}

const Gastos = {
  categoria: lerSelect,
  valor: Number(lerValor)
};

gastos.push(Gastos);

renderizarItem(Gastos);

localStorage.setItem('gastos' , JSON.stringify(gastos));
 

inputValor.value = "";

}

botaoAdicionar.addEventListener('click', adicionar)
//diferente de onclick(calcular), separa responsabilidades
//HTML não precisa saber nada sobre JS


function calcular(){
  const lerRenda = inputRenda.value

const total = gastos.reduce((acumulador, itemAtual) => {
  return acumulador + itemAtual.valor
  
}, 0)

const saldo = Number(lerRenda) - total; 

divResultado.innerHTML = ''
const Item = document.createElement('div')
Item.textContent = `O saldo líquido é: ${saldo.toLocaleString('pt-BR', {
  style: 'currency',
  currency: 'BRL'
})}`;

divResultado.appendChild(Item);

saldo.classList.add('saldo');



}

botaoCalcular.addEventListener('click', calcular)

function renderizarItem(gasto) {
  
  const item = document.createElement('div');

  item.textContent = `Gasto mensal: ${gasto.categoria} |
                      Valor: ${gasto.valor.toLocaleString('pt-BR', {
                        style: 'currency',
                        currency: 'BRL'
                      })}`;

  const botaoRemover = document.createElement('button');
  botaoRemover.textContent = "Remover";

  botaoRemover.classList.add('botaoRemover');
  
  botaoRemover.addEventListener('click', function(){

    const indice = gastos.findIndex(g => g.categoria === gasto.categoria &&
    g.valor === gasto.valor
    );

    gastos.splice(indice, 1);

    item.remove();
    localStorage.setItem('gastos' , JSON.stringify(gastos));
  });

  item.appendChild(botaoRemover);

  divLista.appendChild(item);


}



