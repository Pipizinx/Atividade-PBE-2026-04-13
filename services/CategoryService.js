import Categoria from "../models/CategoryModel.js"
import Produto from "../models//ProductModel.js"
import ProductRepository from "../repositories/ProductRepository.js";
import CategoryRepository from "../repositories/CategoryRepository.js";

class CategoryServices{
    async desativar(id) {
        if(!id || isNaN(id)) {
            throw new Error('ID da categoria é obrigatório!')
        }

        // Verificando se a categoria existe
        const categoria = Categoria.getById(id);

        if (!categoria) {
            throw new Error("Categoria não encontrada!")
        }

        // Desativando a categoria encontrada !
        await Categoria.updateStatus(id, 0)

        // Desativando produtos da categoria
        await Produto.desativarPorCategoria(id)

        return { message: "Categoria e produtos desativados com sucesso!" }
    }

    async delete(id) {
        const totalProdutos = await ProductRepository.countByCategoria(id);

        if(totalProdutos > 0) {
            throw new Error("Não é possivel excluir categoria com produtos vinculados!")
        }

        return await Categoria.delete(id)
    }

    async listarCategory() {
        return await CategoryRepository.getAllCategory()
    }

    async ceateCategory(data) {
        const categoria = new Categoria(data);

        return await CategoryRepository.createCategory(categoria);
    }

    async updateCategory(id, data) {
        const categoria = new Categoria(data);

        return await CategoryRepository.updateCategory(id, categoria);

    }
    
    async deleteCategory(id) {
        if (!id) {
            throw new Error("ID da categoria é obrigatório")
        }

        return await CategoryRepository.deleteCategory(id)
    }
}

export default new CategoryServices();