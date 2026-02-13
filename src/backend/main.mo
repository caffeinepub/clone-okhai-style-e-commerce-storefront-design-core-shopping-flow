import Iter "mo:core/Iter";
import Array "mo:core/Array";
import Map "mo:core/Map";
import Text "mo:core/Text";

actor {
  type Product = {
    id : Text;
    name : Text;
    description : Text;
    price : Nat;
    category : Text;
    imageUrl : Text;
  };

  type Order = {
    id : Text;
    productId : Text;
    quantity : Nat;
    customerName : Text;
    address : Text;
  };

  let products = Map.empty<Text, Product>();
  let orders = Map.empty<Text, Order>();

  // Initialize with sample data
  public shared ({ caller }) func initCatalog() : async () {
    let sampleProducts = [
      {
        id = "1";
        name = "IC Hoodie";
        description = "A warm, stylish Internet Computer hoodie.";
        price = 5000;
        category = "Apparel";
        imageUrl = "https://example.com/hoodie.jpg";
      },
      {
        id = "2";
        name = "IC Mug";
        description = "A ceramic mug with the Internet Computer logo.";
        price = 1500;
        category = "Accessories";
        imageUrl = "https://example.com/mug.jpg";
      },
    ];
    for (product in sampleProducts.values()) {
      products.add(product.id, product);
    };
  };

  public query ({ caller }) func listProducts() : async [Product] {
    products.values().toArray();
  };

  public query ({ caller }) func getProduct(id : Text) : async ?Product {
    products.get(id);
  };

  public query ({ caller }) func listCategories() : async [Text] {
    products.values().toArray().map(func(p) { p.category });
  };

  public shared ({ caller }) func createOrder(productId : Text, quantity : Nat, customerName : Text, address : Text) : async ?Text {
    switch (products.get(productId)) {
      case (null) { null };
      case (?_) {
        let orderId = orders.size().toText();
        let order : Order = {
          id = orderId;
          productId;
          quantity;
          customerName;
          address;
        };
        orders.add(orderId, order);
        ?orderId;
      };
    };
  };

  public query ({ caller }) func getOrder(id : Text) : async ?Order {
    orders.get(id);
  };
};
