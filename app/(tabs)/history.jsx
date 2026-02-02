import { usePathname, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, StyleSheet, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import request from "../../api/request";
import Alert from "../../components/Alert";
import OrderList from "../../components/OrderComponents/OrderList";
import { setPastOrders } from "../../features/order/orderSlice";

const History = () => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [newOrder, setNewOrder] = useState(false);
  const numOrders = useSelector((state) => state.order.currentOrders.length);
  const [currOrderLen, setCurrOrderLen] = useState(numOrders);
  const token = useSelector((state) => state.app.token);
  const router = useRouter();
  const pathname = usePathname();

  const getPastOrders = async () => {
    console.log("fetching past orders...");
    setLoading(true);
    try {
      dispatch(setPastOrders({ orders: [], loading: true }));
      const res = await request.get("/order/", {
        headers: {
          token: "Bearer " + token,
        },
      });

      const orders = res.data;
      dispatch(setPastOrders({ orders: orders, loading: false }));
    } catch (err) {
      console.log("getPastOrders: " + err);
      dispatch(setPastOrders({ orders: [], loading: false }));
    }

    setLoading(false);
  };

  const closeAlert = () => {
    setNewOrder(false);
    router.navigate("/");
  };

  useEffect(() => {
    getPastOrders();
  }, [token]);

  useEffect(() => {
    if (numOrders > currOrderLen && pathname === "/history") {
      setNewOrder(true);
    }
    setCurrOrderLen(numOrders);
    getPastOrders();
  }, [numOrders]);

  return (
    <View style={styles.container}>
      <OrderList />
      <Alert active={newOrder} closeAlert={() => closeAlert()} />
      <ActivityIndicator
        animating={loading}
        size={100}
        style={styles.loadingSymbol(loading)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
    height: "100%",
    flex: 1,
    display: "flex",
    flexDirection: "row",
    backgroundColor: "#191919",
    alignItems: "center",
    justifyContent: "space-between",
    position: "absolute",
    zIndex: 10,
  },
  loadingSymbol: (active) => {
    return {
      display: active ? "flex" : "none",
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      zIndex: 100,
    };
  },
});

export default History;
