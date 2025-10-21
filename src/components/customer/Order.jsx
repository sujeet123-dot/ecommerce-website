const Order = ({ order, products }) => {
  const productsInOrder = [...new Set(order.products)]
    .map((productId) => products.find((p) => p._id === productId))
    .filter(Boolean);

  return (
    <div
      key={order._id}
      className="bg-white/5 backdrop-blur-xl border border-white/10 
                 rounded-2xl shadow-lg p-6 transition-all duration-300 
                 hover:shadow-2xl hover:border-indigo-500/40"
    >
      <div className="space-y-5">
        {/* Order Header */}
        <div className="border-b border-white/10 pb-3 flex justify-between items-center">
          <p className="text-sm text-gray-500">
            Order Date:{" "}
            <span className="text-gray-700 font-medium">
              {new Date(order.createdAt).toLocaleDateString()}
            </span>
          </p>
          <p className="font-bold text-indigo-400 text-lg">
            ₹{order.totalAmount}
          </p>
        </div>

        {/* Products */}
        <div className="space-y-4">
          {productsInOrder.map((product) => (
            <div
              key={product._id}
              className="flex items-center space-x-4 bg-white/5 
                         rounded-xl p-3 hover:bg-white/10 
                         transition-all duration-200"
            >
              <img
                src={"http://localhost:5000/" + product.imageUrl}
                alt={product.name}
                className="w-14 h-14 object-cover rounded-lg border border-white/20"
              />
              <div>
                <p className="font-semibold text-gray-500">{product.name}</p>
                <p className="text-sm text-gray-400">₹{product.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Order