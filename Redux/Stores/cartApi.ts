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
      query: (userId) => `/${userId}`,
      providesTags: ['Cart']
    }),

    addToCart: builder.mutation({
      query: ({ userId, product }) => ({ 
        url: `/${userId}`,
        method: 'POST',
        body: {
          userId,
         product,
        },
        
      }),
      invalidatesTags: ['Cart']
    }),

    updateQuantity: builder.mutation({
      query: ({ userId, productId, type }) => ({
        url: `/quantity`,
        method: 'PATCH',
        body: { userId, productId, type }
      }),
      invalidatesTags: ['Cart']
    }),

    toggleSelect: builder.mutation({
      query: ({ userId, productId, selected }) => ({
        url: `/select`,
        method: 'PATCH',
        body: { userId, productId, selected }
      }),
      invalidatesTags: ['Cart']
    }),

    selectAll: builder.mutation({
      query: ({ userId, selected }) => ({
        url: `/select-all`,
        method: 'PATCH',
        body: { userId, selected }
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
