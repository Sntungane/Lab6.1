import { PhysicalProduct } from "./models/PhysicalProduct";
import { DigitalProduct } from "./models/DigitalProduct";
import { calculateTax } from "./utils/taxCalculator";

const products = [
  new PhysicalProduct("P001", "Laptop", 1200, 2.5),
  new DigitalProduct("D001", "E-Book", 15, 120),
  new PhysicalProduct("P002", "Headphones", 150, 0.8)
];

for (const product of products) {
  console.log(product.displayDetails());
  console.log(`Final Price: $${calculateTax(product).toFixed(2)}`);
  console.log("-------------------------");
}
