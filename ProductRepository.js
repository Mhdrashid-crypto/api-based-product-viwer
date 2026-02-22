import Product from "/product.js";
export default class ProductRepository {

    async getAllProducts() {
        try {

            const response = await fetch("https://dummyjson.com/products");
            const data = await response.json();
            const productsArray = data.products;
            let productList = [];

            for (let item of productsArray) {

                const product = new Product(
                    item.id,
                    item.title,
                    item.description,
                    item.price,
                    item.discountPercentage,
                    item.rating,
                    item.stock,
                    item.brand,
                    item.category,
                    item.thumbnail,
                    item.images
                );

                productList.push(product);
            }

            return productList;

        } catch (error) {
            console.log("Error loading products:", error);
        }
    }
}