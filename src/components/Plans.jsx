import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const plans = [
  { name: "Basic", price: "₹999/month" },
  { name: "Pro", price: "₹1999/month" },
  { name: "Premium", price: "₹2999/month" },
];

function Plans() {
  const navigate = useNavigate();

  return (
    <div className="plans">
      {plans.map((plan, index) => (
        <motion.div
          key={index}
          className="card"
          whileHover={{ scale: 1.1 }}
          onClick={() => navigate("/register")}
        >
          <h2>{plan.name}</h2>
          <p>{plan.price}</p>
        </motion.div>
      ))}
    </div>
  );
}

export default Plans;