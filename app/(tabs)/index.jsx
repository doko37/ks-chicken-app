import { useAudioPlayer } from "expo-audio";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, StyleSheet, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import request from "../../api/request";
import Alert from "../../components/Alert";
import OrderList from "../../components/OrderComponents/OrderList";
import { setToken } from "../../features/app/appSlice";
import {
  setCurrentOrders
} from "../../features/order/orderSlice";

const audioSource = require("../../assets/alert.mp3");

const Orders = () => {
  const dispatch = useDispatch();
  const [newOrder, setNewOrder] = useState(false);
  const [loading, setLoading] = useState(false);
  const orders = useSelector((state) => state.order.currentOrders);
  const token = useSelector((state) => state.app.token);
  const numOrders = useSelector((state) => state.order.currentOrders.length);
  const player = useAudioPlayer(audioSource);

  const getToken = async () => {
    try {
      const login = await request.post("/auth/login/", {
        email: "test@gmail.com",
        password: "pass123",
      });

      dispatch(setToken({ token: login.data.accessToken }));
    } catch (err) {
      console.log(err);
    }
  };

  const fetchData = async () => {
    console.log("fetching data...");
    setLoading(true);

    try {
      const res = await request.get("/order/today", {
        headers: { token: `Bearer ${token}` },
      });
      const data = res.data;
      if (data === "Invalid token") {
        dispatch(setCurrentOrders({ orders: [], loading: true }));
      } else {
        console.log(data.length, orders.length);
        if (data.length > orders.length) {
          setNewOrder(true);
        }
        dispatch(setCurrentOrders({ orders: data, loading: false }));
      }
    } catch (error) {
      console.log("fetchData: " + error);
    }

    setLoading(false);
  };

  const closeAlert = () => {
    setNewOrder(false);
  };

  // const playSound = () => {
  //   setTest(true);
  // };

  // const stopSound = () => {
  //   setTest(false);
  //   player.pause();
  // };

  useEffect(() => {
    const interval = setInterval(() => {
      if (newOrder) {
        player.seekTo(0);
        player.play();
      }
    }, 2000);

    return () => {
      clearInterval(interval);
    };
  }, [newOrder]);

  useEffect(() => {
    if (!newOrder) {
      fetchData();
    }

    const interval = setInterval(() => {
      fetchData();
    }, 60000);

    return () => {
      clearInterval(interval);
    };
  }, [newOrder, token, numOrders]);

  useEffect(() => {
    getToken();
  }, []);

  return (
    <View style={styles.container}>
      <OrderList fetchData={fetchData} />
      <Alert active={newOrder} closeAlert={() => closeAlert()} />
      <ActivityIndicator
        animating={loading}
        size={100}
        style={styles.loadingSymbol(loading)}
      />
      {/* <View style={{ flexDirection: "column" }}>
        <Button onPress={playSound} title="play sound" />
        <Button onPress={stopSound} title="stop sound" />
        <Button onPress={fetchData} title="fetch data" />
      </View> */}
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

export default Orders;
