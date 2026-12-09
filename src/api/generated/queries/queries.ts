// generated with @7nohe/openapi-react-query-codegen@4.0.0-beta.8

import {
  useMutation,
  type UseMutationOptions,
  useQuery,
  type UseQueryOptions,
} from '@tanstack/react-query'
import {
  healthHealthGet,
  iconMeIconMePost,
  listIconRunsIconMeGet,
  listPostAssetsPostMeAssetsGet,
  listPostRunsPostMeGet,
  type Options,
  postMePostMePost,
} from '../requests/sdk.gen'
import type {
  HealthHealthGetData,
  IconMeIconMePostData,
  IconMeIconMePostError,
  ListIconRunsIconMeGetData,
  ListIconRunsIconMeGetError,
  ListPostAssetsPostMeAssetsGetData,
  ListPostRunsPostMeGetData,
  ListPostRunsPostMeGetError,
  PostMePostMePostData,
  PostMePostMePostError,
} from '../requests/types.gen'
import * as Common from './common'

/**
 * Health
 */
export const useHealthHealthGet = <
  TData = Common.HealthHealthGetDefaultResponse,
  TError = unknown,
  TQueryKey extends Array<unknown> = unknown[],
>(
  clientOptions: Options<HealthHealthGetData, true> = {},
  queryKey?: TQueryKey,
  options?: Omit<UseQueryOptions<TData, TError>, 'queryKey' | 'queryFn'>,
) =>
  useQuery<TData, TError>({
    queryKey: Common.UseHealthHealthGetKeyFn(clientOptions, queryKey),
    queryFn: ({ signal }) =>
      healthHealthGet({ ...clientOptions, signal, throwOnError: true }).then(
        (response) => response.data as TData,
      ) as TData,
    ...options,
  })
/**
 * List Icon Runs
 */
export const useListIconRunsIconMeGet = <
  TData = Common.ListIconRunsIconMeGetDefaultResponse,
  TError = ListIconRunsIconMeGetError,
  TQueryKey extends Array<unknown> = unknown[],
>(
  clientOptions: Options<ListIconRunsIconMeGetData, true> = {},
  queryKey?: TQueryKey,
  options?: Omit<UseQueryOptions<TData, TError>, 'queryKey' | 'queryFn'>,
) =>
  useQuery<TData, TError>({
    queryKey: Common.UseListIconRunsIconMeGetKeyFn(clientOptions, queryKey),
    queryFn: ({ signal }) =>
      listIconRunsIconMeGet({ ...clientOptions, signal, throwOnError: true }).then(
        (response) => response.data as TData,
      ) as TData,
    ...options,
  })
/**
 * List Post Runs
 */
export const useListPostRunsPostMeGet = <
  TData = Common.ListPostRunsPostMeGetDefaultResponse,
  TError = ListPostRunsPostMeGetError,
  TQueryKey extends Array<unknown> = unknown[],
>(
  clientOptions: Options<ListPostRunsPostMeGetData, true> = {},
  queryKey?: TQueryKey,
  options?: Omit<UseQueryOptions<TData, TError>, 'queryKey' | 'queryFn'>,
) =>
  useQuery<TData, TError>({
    queryKey: Common.UseListPostRunsPostMeGetKeyFn(clientOptions, queryKey),
    queryFn: ({ signal }) =>
      listPostRunsPostMeGet({ ...clientOptions, signal, throwOnError: true }).then(
        (response) => response.data as TData,
      ) as TData,
    ...options,
  })
/**
 * List Post Assets
 */
export const useListPostAssetsPostMeAssetsGet = <
  TData = Common.ListPostAssetsPostMeAssetsGetDefaultResponse,
  TError = unknown,
  TQueryKey extends Array<unknown> = unknown[],
>(
  clientOptions: Options<ListPostAssetsPostMeAssetsGetData, true> = {},
  queryKey?: TQueryKey,
  options?: Omit<UseQueryOptions<TData, TError>, 'queryKey' | 'queryFn'>,
) =>
  useQuery<TData, TError>({
    queryKey: Common.UseListPostAssetsPostMeAssetsGetKeyFn(clientOptions, queryKey),
    queryFn: ({ signal }) =>
      listPostAssetsPostMeAssetsGet({
        ...clientOptions,
        signal,
        throwOnError: true,
      }).then((response) => response.data as TData) as TData,
    ...options,
  })
/**
 * Icon Me
 */
export const useIconMeIconMePost = <
  TData = Common.IconMeIconMePostMutationResult,
  TError = IconMeIconMePostError,
  TQueryKey extends Array<unknown> = unknown[],
  TContext = unknown,
>(
  mutationKey?: TQueryKey,
  options?: Omit<
    UseMutationOptions<TData, TError, Options<IconMeIconMePostData, true>, TContext>,
    'mutationKey' | 'mutationFn'
  >,
) =>
  useMutation<TData, TError, Options<IconMeIconMePostData, true>, TContext>({
    mutationKey: Common.UseIconMeIconMePostKeyFn(mutationKey),
    mutationFn: (clientOptions) =>
      iconMeIconMePost({
        ...clientOptions,
        throwOnError: true,
      }) as unknown as Promise<TData>,
    ...options,
  })
/**
 * Post Me
 */
export const usePostMePostMePost = <
  TData = Common.PostMePostMePostMutationResult,
  TError = PostMePostMePostError,
  TQueryKey extends Array<unknown> = unknown[],
  TContext = unknown,
>(
  mutationKey?: TQueryKey,
  options?: Omit<
    UseMutationOptions<TData, TError, Options<PostMePostMePostData, true>, TContext>,
    'mutationKey' | 'mutationFn'
  >,
) =>
  useMutation<TData, TError, Options<PostMePostMePostData, true>, TContext>({
    mutationKey: Common.UsePostMePostMePostKeyFn(mutationKey),
    mutationFn: (clientOptions) =>
      postMePostMePost({
        ...clientOptions,
        throwOnError: true,
      }) as unknown as Promise<TData>,
    ...options,
  })
