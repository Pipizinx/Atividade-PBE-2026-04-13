import CategoryService from "../services/CategoryService.js";

class CategoryController {
async index(req, res, next) {
    try {
      const Category = await CategoryService.listarCategory();
      return res.json(Category);
    } catch (error) {
      next(error);
    }
}

async store(req, res, next) {
  try {
    const Category = req.body;

    await CategoryService.ceateCategory(Category);
    res.status(201).json({ message: "Categoria cadastrado com sucesso!"})
  } catch (error) {
    next(error);

  }
}

async update(req, res, next) {
  try {
    const { id } = req.params
    const Category = req.body

    await CategoryService.updateCategory(id, Category);
    res.status(201).json({ message: "Categoria atualizado com sucesso"})
  } catch (error) {
    next(error);
  }
}

async destroy(req, res, next) {
  try {
    const { id } = req.params;

    await CategoryService.deleteCategory(id);
    res.status(200).json({ message: "categoria removido com sucesso!"})
  } catch (error) {
    next(error);
  }
}
}

export default new CategoryController();