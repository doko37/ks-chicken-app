import { usePathname } from "expo-router";
import { ActivityIndicator, ScrollView, StyleSheet, View } from "react-native";
import { useSelector } from "react-redux";
import Order from "./Order";

const OrderList = ({ fetchData }) => {
  const orders = useSelector((state) => state.order);
  const currOrders = useSelector((state) => state.order.currentOrders);
  const pastOrders = useSelector((state) => state.order.pastOrders);
  const app = useSelector((state) => state.app);
  const pathname = usePathname();

  return (
    <View style={styles.container}>
      <ScrollView>
        {pathname === "/"
          ? currOrders.map((order) => (
              <Order
                fname={order.user.fname}
                lname={order.user.lname}
                time={order.pickupTime}
                date={order.pickupDate}
                orderNo={order.orderNo}
                confirmed={order.confirmed}
                key={order._id}
                user={order.user}
                token={app.token}
                fetchData={fetchData}
              />
            ))
          : pathname === "/history"
            ? pastOrders.map((order) => {
                return (
                  <Order
                    fname={order.user.fname}
                    lname={order.user.lname}
                    time={order.pickupTime}
                    date={order.pickupDate}
                    orderNo={order.orderNo}
                    confirmed={order.confirmed}
                    key={order._id}
                    user={order.user}
                    token={app.token}
                    completed={true}
                    completedAt={order.completedAt}
                  />
                );
              })
            : null}
      </ScrollView>
      <ActivityIndicator
        style={styles.spinner(orders.loading ? "flex" : "none")}
        size={80}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: "relative",
    zIndex: 5,
    flex: 1,
    margin: 16,
    marginLeft: 16,
  },
  spinner: (loading) => {
    return {
      display: loading,
      position: "absolute",
      top: 0,
      bottom: 0,
      left: 0,
      right: 0,
      zIndex: 10,
    };
  },
});

export default OrderList;
