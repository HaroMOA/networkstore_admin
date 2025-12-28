# DashboardApi

All URIs are relative to *http://localhost*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**dashboardControllerGetCategoryPerformance**](#dashboardcontrollergetcategoryperformance) | **GET** /api/v1/dashboard/category-performance | Get category performance|
|[**dashboardControllerGetLowStock**](#dashboardcontrollergetlowstock) | **GET** /api/v1/dashboard/low-stock | Get low stock products|
|[**dashboardControllerGetOrdersByStatus**](#dashboardcontrollergetordersbystatus) | **GET** /api/v1/dashboard/orders-by-status | Get orders grouped by status|
|[**dashboardControllerGetOverview**](#dashboardcontrollergetoverview) | **GET** /api/v1/dashboard/overview | Get dashboard overview|
|[**dashboardControllerGetRecentActivities**](#dashboardcontrollergetrecentactivities) | **GET** /api/v1/dashboard/recent-activities | Get recent activities|
|[**dashboardControllerGetRevenueChart**](#dashboardcontrollergetrevenuechart) | **GET** /api/v1/dashboard/revenue-chart | Get revenue chart data|
|[**dashboardControllerGetTopCustomers**](#dashboardcontrollergettopcustomers) | **GET** /api/v1/dashboard/top-customers | Get top customers by spending|
|[**dashboardControllerGetTopProducts**](#dashboardcontrollergettopproducts) | **GET** /api/v1/dashboard/top-products | Get top selling products|

# **dashboardControllerGetCategoryPerformance**
> dashboardControllerGetCategoryPerformance()


### Example

```typescript
import {
    DashboardApi,
    Configuration
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new DashboardApi(configuration);

let period: 'today' | 'week' | 'month' | 'year'; //Time period (optional) (default to 'month')

const { status, data } = await apiInstance.dashboardControllerGetCategoryPerformance(
    period
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **period** | [**&#39;today&#39; | &#39;week&#39; | &#39;month&#39; | &#39;year&#39;**]**Array<&#39;today&#39; &#124; &#39;week&#39; &#124; &#39;month&#39; &#124; &#39;year&#39;>** | Time period | (optional) defaults to 'month'|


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
|**200** | Category performance |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **dashboardControllerGetLowStock**
> dashboardControllerGetLowStock()


### Example

```typescript
import {
    DashboardApi,
    Configuration
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new DashboardApi(configuration);

const { status, data } = await apiInstance.dashboardControllerGetLowStock();
```

### Parameters
This endpoint does not have any parameters.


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
|**200** | Low stock products |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **dashboardControllerGetOrdersByStatus**
> dashboardControllerGetOrdersByStatus()


### Example

```typescript
import {
    DashboardApi,
    Configuration
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new DashboardApi(configuration);

const { status, data } = await apiInstance.dashboardControllerGetOrdersByStatus();
```

### Parameters
This endpoint does not have any parameters.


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
|**200** | Orders by status |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **dashboardControllerGetOverview**
> dashboardControllerGetOverview()


### Example

```typescript
import {
    DashboardApi,
    Configuration
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new DashboardApi(configuration);

let period: 'today' | 'week' | 'month' | 'year'; //Time period (optional) (default to 'month')

const { status, data } = await apiInstance.dashboardControllerGetOverview(
    period
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **period** | [**&#39;today&#39; | &#39;week&#39; | &#39;month&#39; | &#39;year&#39;**]**Array<&#39;today&#39; &#124; &#39;week&#39; &#124; &#39;month&#39; &#124; &#39;year&#39;>** | Time period | (optional) defaults to 'month'|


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
|**200** | Dashboard overview |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **dashboardControllerGetRecentActivities**
> dashboardControllerGetRecentActivities()


### Example

```typescript
import {
    DashboardApi,
    Configuration
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new DashboardApi(configuration);

const { status, data } = await apiInstance.dashboardControllerGetRecentActivities();
```

### Parameters
This endpoint does not have any parameters.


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
|**200** | Recent activities |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **dashboardControllerGetRevenueChart**
> dashboardControllerGetRevenueChart()


### Example

```typescript
import {
    DashboardApi,
    Configuration
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new DashboardApi(configuration);

let period: 'today' | 'week' | 'month' | 'year'; //Time period (optional) (default to 'month')

const { status, data } = await apiInstance.dashboardControllerGetRevenueChart(
    period
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **period** | [**&#39;today&#39; | &#39;week&#39; | &#39;month&#39; | &#39;year&#39;**]**Array<&#39;today&#39; &#124; &#39;week&#39; &#124; &#39;month&#39; &#124; &#39;year&#39;>** | Time period | (optional) defaults to 'month'|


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
|**200** | Revenue chart data |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **dashboardControllerGetTopCustomers**
> dashboardControllerGetTopCustomers()


### Example

```typescript
import {
    DashboardApi,
    Configuration
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new DashboardApi(configuration);

const { status, data } = await apiInstance.dashboardControllerGetTopCustomers();
```

### Parameters
This endpoint does not have any parameters.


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
|**200** | Top customers |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **dashboardControllerGetTopProducts**
> dashboardControllerGetTopProducts()


### Example

```typescript
import {
    DashboardApi,
    Configuration
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new DashboardApi(configuration);

let period: 'today' | 'week' | 'month' | 'year'; //Time period (optional) (default to 'month')

const { status, data } = await apiInstance.dashboardControllerGetTopProducts(
    period
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **period** | [**&#39;today&#39; | &#39;week&#39; | &#39;month&#39; | &#39;year&#39;**]**Array<&#39;today&#39; &#124; &#39;week&#39; &#124; &#39;month&#39; &#124; &#39;year&#39;>** | Time period | (optional) defaults to 'month'|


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
|**200** | Top selling products |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

