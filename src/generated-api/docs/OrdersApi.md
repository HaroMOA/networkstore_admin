# OrdersApi

All URIs are relative to *http://localhost*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**ordersControllerCancel**](#orderscontrollercancel) | **PATCH** /api/v1/orders/{id}/cancel | Cancel order|
|[**ordersControllerCreate**](#orderscontrollercreate) | **POST** /api/v1/orders | Create order from cart|
|[**ordersControllerFindAll**](#orderscontrollerfindall) | **GET** /api/v1/orders | Get all orders|
|[**ordersControllerFindAllAdmin**](#orderscontrollerfindalladmin) | **GET** /api/v1/orders/admin/all | Get all orders (Admin)|
|[**ordersControllerFindByOrderNumber**](#orderscontrollerfindbyordernumber) | **GET** /api/v1/orders/number/{orderNumber} | Get order by order number|
|[**ordersControllerFindOne**](#orderscontrollerfindone) | **GET** /api/v1/orders/{id} | Get order by ID|
|[**ordersControllerGetStatistics**](#orderscontrollergetstatistics) | **GET** /api/v1/orders/admin/statistics | Get order statistics (Admin)|
|[**ordersControllerRetryPayment**](#orderscontrollerretrypayment) | **POST** /api/v1/orders/{id}/retry-payment | Retry payment for order|
|[**ordersControllerUpdateStatus**](#orderscontrollerupdatestatus) | **PATCH** /api/v1/orders/{id}/status | Update order status (Admin)|

# **ordersControllerCancel**
> any ordersControllerCancel()

Cancel order. Only pending or confirmed orders can be cancelled by customer.

### Example

```typescript
import {
    OrdersApi,
    Configuration
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new OrdersApi(configuration);

let id: number; //Order ID (default to undefined)

const { status, data } = await apiInstance.ordersControllerCancel(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**number**] | Order ID | defaults to undefined|


### Return type

**any**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Order cancelled successfully |  -  |
|**400** | Bad request - Cannot cancel at this stage |  -  |
|**401** | Unauthorized - Authentication required |  -  |
|**403** | Forbidden - Not owner of this order |  -  |
|**404** | Order not found |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **ordersControllerCreate**
> any ordersControllerCreate(createOrderDto)

Create a new order from current cart. Validates cart, addresses, stock. Clears cart after successful order.

### Example

```typescript
import {
    OrdersApi,
    Configuration,
    CreateOrderDto
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new OrdersApi(configuration);

let createOrderDto: CreateOrderDto; //

const { status, data } = await apiInstance.ordersControllerCreate(
    createOrderDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **createOrderDto** | **CreateOrderDto**|  | |


### Return type

**any**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**201** | Order created successfully |  -  |
|**400** | Bad request - Cart validation failed or insufficient stock |  -  |
|**401** | Unauthorized - Authentication required |  -  |
|**404** | Address not found |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **ordersControllerFindAll**
> any ordersControllerFindAll()

Get all orders for authenticated user with filters and pagination.

### Example

```typescript
import {
    OrdersApi,
    Configuration
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new OrdersApi(configuration);

let status: 'all' | '1' | '2' | '3' | '4' | '5' | '6' | '7'; //Filter by order status (optional) (default to undefined)
let search: string; //Search by order number, customer name, email (optional) (default to undefined)
let sortBy: 'created_at' | 'total_amount' | 'order_number'; //Sort by field (optional) (default to undefined)
let sortOrder: 'asc' | 'desc'; //Sort order (optional) (default to undefined)
let page: number; //Page number (optional) (default to undefined)
let limit: number; //Items per page (optional) (default to undefined)

const { status, data } = await apiInstance.ordersControllerFindAll(
    status,
    search,
    sortBy,
    sortOrder,
    page,
    limit
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **status** | [**&#39;all&#39; | &#39;1&#39; | &#39;2&#39; | &#39;3&#39; | &#39;4&#39; | &#39;5&#39; | &#39;6&#39; | &#39;7&#39;**]**Array<&#39;all&#39; &#124; &#39;1&#39; &#124; &#39;2&#39; &#124; &#39;3&#39; &#124; &#39;4&#39; &#124; &#39;5&#39; &#124; &#39;6&#39; &#124; &#39;7&#39;>** | Filter by order status | (optional) defaults to undefined|
| **search** | [**string**] | Search by order number, customer name, email | (optional) defaults to undefined|
| **sortBy** | [**&#39;created_at&#39; | &#39;total_amount&#39; | &#39;order_number&#39;**]**Array<&#39;created_at&#39; &#124; &#39;total_amount&#39; &#124; &#39;order_number&#39;>** | Sort by field | (optional) defaults to undefined|
| **sortOrder** | [**&#39;asc&#39; | &#39;desc&#39;**]**Array<&#39;asc&#39; &#124; &#39;desc&#39;>** | Sort order | (optional) defaults to undefined|
| **page** | [**number**] | Page number | (optional) defaults to undefined|
| **limit** | [**number**] | Items per page | (optional) defaults to undefined|


### Return type

**any**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Orders retrieved successfully |  -  |
|**401** | Unauthorized - Authentication required |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **ordersControllerFindAllAdmin**
> ordersControllerFindAllAdmin()

Get all orders from all users with filters and pagination. Admin only.

### Example

```typescript
import {
    OrdersApi,
    Configuration
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new OrdersApi(configuration);

let status: 'all' | '1' | '2' | '3' | '4' | '5' | '6' | '7'; //Filter by order status (optional) (default to undefined)
let search: string; //Search by order number, customer name, email (optional) (default to undefined)
let sortBy: 'created_at' | 'total_amount' | 'order_number'; //Sort by field (optional) (default to undefined)
let sortOrder: 'asc' | 'desc'; //Sort order (optional) (default to undefined)
let page: number; //Page number (optional) (default to undefined)
let limit: number; //Items per page (optional) (default to undefined)

const { status, data } = await apiInstance.ordersControllerFindAllAdmin(
    status,
    search,
    sortBy,
    sortOrder,
    page,
    limit
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **status** | [**&#39;all&#39; | &#39;1&#39; | &#39;2&#39; | &#39;3&#39; | &#39;4&#39; | &#39;5&#39; | &#39;6&#39; | &#39;7&#39;**]**Array<&#39;all&#39; &#124; &#39;1&#39; &#124; &#39;2&#39; &#124; &#39;3&#39; &#124; &#39;4&#39; &#124; &#39;5&#39; &#124; &#39;6&#39; &#124; &#39;7&#39;>** | Filter by order status | (optional) defaults to undefined|
| **search** | [**string**] | Search by order number, customer name, email | (optional) defaults to undefined|
| **sortBy** | [**&#39;created_at&#39; | &#39;total_amount&#39; | &#39;order_number&#39;**]**Array<&#39;created_at&#39; &#124; &#39;total_amount&#39; &#124; &#39;order_number&#39;>** | Sort by field | (optional) defaults to undefined|
| **sortOrder** | [**&#39;asc&#39; | &#39;desc&#39;**]**Array<&#39;asc&#39; &#124; &#39;desc&#39;>** | Sort order | (optional) defaults to undefined|
| **page** | [**number**] | Page number | (optional) defaults to undefined|
| **limit** | [**number**] | Items per page | (optional) defaults to undefined|


### Return type

void (empty response body)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Orders retrieved successfully |  -  |
|**401** | Unauthorized - Authentication required |  -  |
|**403** | Forbidden - Admin access required |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **ordersControllerFindByOrderNumber**
> ordersControllerFindByOrderNumber()

Get detailed order information by order number. Validates ownership for customers.

### Example

```typescript
import {
    OrdersApi,
    Configuration
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new OrdersApi(configuration);

let orderNumber: string; //Order number (default to undefined)

const { status, data } = await apiInstance.ordersControllerFindByOrderNumber(
    orderNumber
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **orderNumber** | [**string**] | Order number | defaults to undefined|


### Return type

void (empty response body)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Order retrieved successfully |  -  |
|**401** | Unauthorized - Authentication required |  -  |
|**403** | Forbidden - Not owner of this order |  -  |
|**404** | Order not found |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **ordersControllerFindOne**
> ordersControllerFindOne()

Get detailed order information by ID. Validates ownership for customers, admins can view all.

### Example

```typescript
import {
    OrdersApi,
    Configuration
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new OrdersApi(configuration);

let id: number; //Order ID (default to undefined)

const { status, data } = await apiInstance.ordersControllerFindOne(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**number**] | Order ID | defaults to undefined|


### Return type

void (empty response body)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Order retrieved successfully |  -  |
|**401** | Unauthorized - Authentication required |  -  |
|**403** | Forbidden - Not owner of this order |  -  |
|**404** | Order not found |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **ordersControllerGetStatistics**
> any ordersControllerGetStatistics()

Get order statistics including total orders, revenue, status breakdown. Admin only.

### Example

```typescript
import {
    OrdersApi,
    Configuration
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new OrdersApi(configuration);

const { status, data } = await apiInstance.ordersControllerGetStatistics();
```

### Parameters
This endpoint does not have any parameters.


### Return type

**any**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Statistics retrieved successfully |  -  |
|**401** | Unauthorized - Authentication required |  -  |
|**403** | Forbidden - Admin access required |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **ordersControllerRetryPayment**
> any ordersControllerRetryPayment()

Retry MoMo payment for an unpaid/failed order. Returns new payment URL.

### Example

```typescript
import {
    OrdersApi,
    Configuration
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new OrdersApi(configuration);

let id: number; //Order ID (default to undefined)

const { status, data } = await apiInstance.ordersControllerRetryPayment(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**number**] | Order ID | defaults to undefined|


### Return type

**any**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | New payment created |  -  |
|**400** | Order is already paid or not eligible for retry |  -  |
|**404** | Order not found |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **ordersControllerUpdateStatus**
> ordersControllerUpdateStatus(updateOrderStatusDto)

Update order status. Validates status transitions, creates history entry. Admin only.

### Example

```typescript
import {
    OrdersApi,
    Configuration,
    UpdateOrderStatusDto
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new OrdersApi(configuration);

let id: number; //Order ID (default to undefined)
let updateOrderStatusDto: UpdateOrderStatusDto; //

const { status, data } = await apiInstance.ordersControllerUpdateStatus(
    id,
    updateOrderStatusDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **updateOrderStatusDto** | **UpdateOrderStatusDto**|  | |
| **id** | [**number**] | Order ID | defaults to undefined|


### Return type

void (empty response body)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Order status updated successfully |  -  |
|**400** | Bad request - Invalid status transition |  -  |
|**401** | Unauthorized - Authentication required |  -  |
|**403** | Forbidden - Admin access required |  -  |
|**404** | Order not found |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

