import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import API from 'constants/BackendAPI'
export const cartApi = createApi({
  reducerPath: 'cartApi',
  baseQuery: fetchBaseQuery({
    baseUrl: `${API.BASE_URL}/api/retailcart`
  }),
  tagTypes: ['Cart'],
  endpoints: builder => ({
    getCart: builder.query<any[], number>({
      query: userId => `/${userId}`,
      providesTags: ['Cart']
    }),

    addToCart: builder.mutation({
      query: ({ userId, product }) => ({
        url: `/${userId}`,
        method: 'POST',
        body: product
      }),
      invalidatesTags: ['Cart']
    }),

    updateQuantity: builder.mutation({
      query: body => ({
        url: `/quantity`,
        method: 'PATCH',
        body
      }),
      invalidatesTags: ['Cart']
    }),

    toggleSelect: builder.mutation({
      query: body => ({
        url: `/select`,
        method: 'PATCH',
        body
      }),
      invalidatesTags: ['Cart']
    }),

    selectAll: builder.mutation({
      query: body => ({
        url: `/select-all`,
        method: 'PATCH',
        body
      }),
      invalidatesTags: ['Cart']
    }),

    removeItem: builder.mutation({
      query: ({ userId, productId }) => ({
        url: `/${userId}/${productId}`,
        method: 'DELETE'
      }),
      invalidatesTags: ['Cart']
    })
  })
})

export const {
  useGetCartQuery,
  useAddToCartMutation,
  useUpdateQuantityMutation,
  useToggleSelectMutation,
  useSelectAllMutation,
  useRemoveItemMutation
} = cartApi
