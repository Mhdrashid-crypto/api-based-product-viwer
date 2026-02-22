import ProductRepository from "/ProductRepository.js";

const repo = new ProductRepository();

async function loadProducts() {

    const products = await repo.getAllProducts();

    console.log(products);

}

loadProducts();