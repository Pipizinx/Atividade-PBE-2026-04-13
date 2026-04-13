import Produto from "../models/ProductModel.js";
import ProductRepository from "../repositories/ProductRepository.js";
import CategoryModel from "../repositories/CategoryRepository.js";
import {validarCamposObrigatorios, validarPreco, validarEstoque} from "../validators/product.validator.js";

class ProdutoService {
    async listar() {
        return await ProductRepository.getAllProduct()
    }

    async criarProduto(data) {
        validarCamposObrigatorios(data)
        validarPreco(data)
        validarEstoque(data)

        // getById (idCorreto)
        // Vai me retornar todas as informações da categoria
        let categoria = await CategoryModel.getById(data.categoria_id);

        if(!categoria) {
            throw new Error("Categoria não existe!")
        }

        if (categoria.status === 0) {
            throw new Error("Não é possível cadastrar produto em categoria desativada!")
        }

        if (data.destaque) {
            const totalDestaque = await ProductRepository.countDestaques();

            if (totalDestaque >= 5) {
                throw new Error('Limite de produtos em destaque foi atingido!');
                
            }
        }

        // Model --> Cuida da estrutura dos dados
        const produto = new Produto(data);

        // Repository --> Cuida do banco (INSERT, UPDATE, SELECT)
        return await ProductRepository.createProduct(produto);
    }

    async atualizar(id, data) {
        if (!id) {
            throw new Error("ID do produto é obrigatório")
        }

        const produtoAtual = await ProductRepository.getById(id)

        if(!produtoAtual) {
            throw new Error("Produto não encontrado!")
        }

        if(data.categoria_id) {
            const categoria = await CategoryModel.getById(data.categoria_id)

            if(!categoria || categoria.status === 0) {
                throw new Error('Categoria inválida ou desativada!')
            }
        }

        validarCamposObrigatorios(data)
        validarPreco(data)
        validarEstoque(data)

        if (data.destaque && !produtoAtual.destaque) {
            const totalDestaque = await ProductRepository.countDestaques();

            if (totalDestaque >= 5 ) {
                throw new Error("Limite de produtos em destaque atingido!")
            }
        }

         // Model --> Cuida da estrutura dos dados
        const produto = new Produto(data);

        // Repository --> Cuida do banco (INSERT, UPDATE, SELECT)
        return await ProductRepository.updateProduct(id, produto);

    }
    
    async deletar(id) {
        if (!id) {
            throw new Error("ID do produto é obrigatório")
        }

        return await ProductRepository.deleteProduct(id)
    }
}

export default new ProdutoService();