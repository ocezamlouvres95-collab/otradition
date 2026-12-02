import { onRequestGet as __api_admin_catalog_js_onRequestGet } from "C:\\Users\\Youssef\\Documents\\Documents\\ot\\functions\\api\\admin\\catalog.js"
import { onRequestPut as __api_admin_catalog_js_onRequestPut } from "C:\\Users\\Youssef\\Documents\\Documents\\ot\\functions\\api\\admin\\catalog.js"
import { onRequestDelete as __api_admin_image_js_onRequestDelete } from "C:\\Users\\Youssef\\Documents\\Documents\\ot\\functions\\api\\admin\\image.js"
import { onRequestPost as __api_admin_image_js_onRequestPost } from "C:\\Users\\Youssef\\Documents\\Documents\\ot\\functions\\api\\admin\\image.js"
import { onRequestGet as __api_admin_orders_js_onRequestGet } from "C:\\Users\\Youssef\\Documents\\Documents\\ot\\functions\\api\\admin\\orders.js"
import { onRequestPost as __api_admin_orders_js_onRequestPost } from "C:\\Users\\Youssef\\Documents\\Documents\\ot\\functions\\api\\admin\\orders.js"
import { onRequestGet as __api_admin_promos_js_onRequestGet } from "C:\\Users\\Youssef\\Documents\\Documents\\ot\\functions\\api\\admin\\promos.js"
import { onRequestPut as __api_admin_promos_js_onRequestPut } from "C:\\Users\\Youssef\\Documents\\Documents\\ot\\functions\\api\\admin\\promos.js"
import { onRequestGet as __api_admin_recipes_js_onRequestGet } from "C:\\Users\\Youssef\\Documents\\Documents\\ot\\functions\\api\\admin\\recipes.js"
import { onRequestPut as __api_admin_recipes_js_onRequestPut } from "C:\\Users\\Youssef\\Documents\\Documents\\ot\\functions\\api\\admin\\recipes.js"
import { onRequestGet as __api_admin_settings_js_onRequestGet } from "C:\\Users\\Youssef\\Documents\\Documents\\ot\\functions\\api\\admin\\settings.js"
import { onRequestPut as __api_admin_settings_js_onRequestPut } from "C:\\Users\\Youssef\\Documents\\Documents\\ot\\functions\\api\\admin\\settings.js"
import { onRequestGet as __api_admin_stats_js_onRequestGet } from "C:\\Users\\Youssef\\Documents\\Documents\\ot\\functions\\api\\admin\\stats.js"
import { onRequestGet as __api_img__id__js_onRequestGet } from "C:\\Users\\Youssef\\Documents\\Documents\\ot\\functions\\api\\img\\[id].js"
import { onRequestGet as __api_board_js_onRequestGet } from "C:\\Users\\Youssef\\Documents\\Documents\\ot\\functions\\api\\board.js"
import { onRequestGet as __api_menu_js_onRequestGet } from "C:\\Users\\Youssef\\Documents\\Documents\\ot\\functions\\api\\menu.js"
import { onRequestPost as __api_order_js_onRequestPost } from "C:\\Users\\Youssef\\Documents\\Documents\\ot\\functions\\api\\order.js"
import { onRequestPost as __api_pay_js_onRequestPost } from "C:\\Users\\Youssef\\Documents\\Documents\\ot\\functions\\api\\pay.js"
import { onRequestPost as __api_stripe_webhook_js_onRequestPost } from "C:\\Users\\Youssef\\Documents\\Documents\\ot\\functions\\api\\stripe-webhook.js"
import { onRequestGet as __api_track_js_onRequestGet } from "C:\\Users\\Youssef\\Documents\\Documents\\ot\\functions\\api\\track.js"
import { onRequest as __api_admin__middleware_js_onRequest } from "C:\\Users\\Youssef\\Documents\\Documents\\ot\\functions\\api\\admin\\_middleware.js"

export const routes = [
    {
      routePath: "/api/admin/catalog",
      mountPath: "/api/admin",
      method: "GET",
      middlewares: [],
      modules: [__api_admin_catalog_js_onRequestGet],
    },
  {
      routePath: "/api/admin/catalog",
      mountPath: "/api/admin",
      method: "PUT",
      middlewares: [],
      modules: [__api_admin_catalog_js_onRequestPut],
    },
  {
      routePath: "/api/admin/image",
      mountPath: "/api/admin",
      method: "DELETE",
      middlewares: [],
      modules: [__api_admin_image_js_onRequestDelete],
    },
  {
      routePath: "/api/admin/image",
      mountPath: "/api/admin",
      method: "POST",
      middlewares: [],
      modules: [__api_admin_image_js_onRequestPost],
    },
  {
      routePath: "/api/admin/orders",
      mountPath: "/api/admin",
      method: "GET",
      middlewares: [],
      modules: [__api_admin_orders_js_onRequestGet],
    },
  {
      routePath: "/api/admin/orders",
      mountPath: "/api/admin",
      method: "POST",
      middlewares: [],
      modules: [__api_admin_orders_js_onRequestPost],
    },
  {
      routePath: "/api/admin/promos",
      mountPath: "/api/admin",
      method: "GET",
      middlewares: [],
      modules: [__api_admin_promos_js_onRequestGet],
    },
  {
      routePath: "/api/admin/promos",
      mountPath: "/api/admin",
      method: "PUT",
      middlewares: [],
      modules: [__api_admin_promos_js_onRequestPut],
    },
  {
      routePath: "/api/admin/recipes",
      mountPath: "/api/admin",
      method: "GET",
      middlewares: [],
      modules: [__api_admin_recipes_js_onRequestGet],
    },
  {
      routePath: "/api/admin/recipes",
      mountPath: "/api/admin",
      method: "PUT",
      middlewares: [],
      modules: [__api_admin_recipes_js_onRequestPut],
    },
  {
      routePath: "/api/admin/settings",
      mountPath: "/api/admin",
      method: "GET",
      middlewares: [],
      modules: [__api_admin_settings_js_onRequestGet],
    },
  {
      routePath: "/api/admin/settings",
      mountPath: "/api/admin",
      method: "PUT",
      middlewares: [],
      modules: [__api_admin_settings_js_onRequestPut],
    },
  {
      routePath: "/api/admin/stats",
      mountPath: "/api/admin",
      method: "GET",
      middlewares: [],
      modules: [__api_admin_stats_js_onRequestGet],
    },
  {
      routePath: "/api/img/:id",
      mountPath: "/api/img",
      method: "GET",
      middlewares: [],
      modules: [__api_img__id__js_onRequestGet],
    },
  {
      routePath: "/api/board",
      mountPath: "/api",
      method: "GET",
      middlewares: [],
      modules: [__api_board_js_onRequestGet],
    },
  {
      routePath: "/api/menu",
      mountPath: "/api",
      method: "GET",
      middlewares: [],
      modules: [__api_menu_js_onRequestGet],
    },
  {
      routePath: "/api/order",
      mountPath: "/api",
      method: "POST",
      middlewares: [],
      modules: [__api_order_js_onRequestPost],
    },
  {
      routePath: "/api/pay",
      mountPath: "/api",
      method: "POST",
      middlewares: [],
      modules: [__api_pay_js_onRequestPost],
    },
  {
      routePath: "/api/stripe-webhook",
      mountPath: "/api",
      method: "POST",
      middlewares: [],
      modules: [__api_stripe_webhook_js_onRequestPost],
    },
  {
      routePath: "/api/track",
      mountPath: "/api",
      method: "GET",
      middlewares: [],
      modules: [__api_track_js_onRequestGet],
    },
  {
      routePath: "/api/admin",
      mountPath: "/api/admin",
      method: "",
      middlewares: [__api_admin__middleware_js_onRequest],
      modules: [],
    },
  ]