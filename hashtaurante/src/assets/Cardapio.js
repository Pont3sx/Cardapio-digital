import imgBurguer from "./Pratos/Burguer.jpg";
import imgDuplo from "./Pratos/Duplo.jpg";
import imgCheddar from "./Pratos/Cheddar.jpg";
import imgBatata from "./Pratos/batatacone.jpg";

import imgBrownie from "./Sobremesas/Chocolate-Brownie.jpg"
import imgMousse from "./sobremesas/Mousse-de-Maracuja.jpg";
import imgMousseChoco from "./sobremesas/Mousse-tres-chocolates.jpg";

import imgAguasemGas from "./bebidas/águasemgás.jpg";
import imgAguacomGas from "./bebidas/águagás.jpg";
import imgCocaCola from "./bebidas/Coca-Cola.jpg";
import imgGuarana from "./bebidas/guarana.jpg";
import imgCorona from "./bebidas/Corona.jpg";


const Burguer = {
  nome: "Burguer de Picanha",
  preco: "R$ 44,90",
  imagem: imgBurguer,
  descricao: "Burguer de Picanha Angus, Queijo cheddar, Molho de queijo Minas, Crisp de cebola e Geléia de bacon.",
};

const Duplo = {
  nome: "Cheeseburguer Duplo",
  preco: "R$ 67,90",
  imagem: imgDuplo,
  descricao:
    "2 Burguer Angus, 4 fatias de queijo prato, Cebola roxa, Tomate fatiado, Folhas de Alface.",
};

const Cheddar = {
  nome: "Cheddar Duplo",
  preco: "R$ 30,90",
  imagem: imgCheddar,
  descricao:
    "2 Burguer Angus, Queijo cheddar, Baconese, Tomate fatiado, Folhas de Alface, Batatas Fritas.",
};

const Batata = {
  nome: "Batata Cone",
  preco: "R$ 24,90",
  imagem: imgBatata,
  descricao:
    "Batatas com molho de cheddar e Fatias de Bacon.",
};

const Brownie = {
  nome: "Brownie",
  preco: "R$ 28,90",
  imagem: imgBrownie,
  descricao:
    "Delicioso brownie caseiro, sorvete de creme, calda quente de chocolate.",
};

const Mousse = {
  nome: "Mousse de Maracujá",
  preco: "R$ 30,90",
  imagem: imgMousse,
  descricao:
    "Cremoso Mousse de maracujá feito com maracujá da culinária brasileira.",
};

const MousseChoco = {
  nome: "Mousse de 3 Chocolates",
  preco: "R$ 34,90",
  imagem: imgMousseChoco,
  descricao:
    "Cremoso Mousse com ganache de chocolate, Chocolate ao leite e chocolate meio amargo.",
};

const AguasemGas = {
  nome: "Água sem gás",
  preco: "R$ 6,90",
  imagem: imgAguasemGas,
  descricao: "310ml",
};

const AguacomGas = {
  nome: "Água com gás",
  preco: "R$ 7,90",
  imagem: imgAguacomGas,
  descricao: "310ml",
};

const CocaCola = {
  nome: "Coca-Cola",
  preco: "R$ 7,90",
  imagem: imgCocaCola,
  descricao: "350ml",
};

const Guarana = {
  nome: "Guaraná Antártica",
  preco: "R$ 6,90",
  imagem: imgGuarana,
  descricao: "269ml",
};

const Corona = {
  nome: "Corona",
  preco: "R$ 15,90",
  imagem: imgCorona,
  descricao: "355ml",
};

export const pratosPrincipais = [Burguer, Duplo, Cheddar, Batata];

export const sobremesas = [Brownie, Mousse, MousseChoco];

export const bebidas = [CocaCola, AguasemGas, AguacomGas, Guarana, Corona];