// generated with @7nohe/openapi-react-query-codegen@4.0.0-beta.8

import { queryOptions } from '@tanstack/react-query'
import {
  healthHealthGet,
  listIconRunsIconMeGet,
  listPostAssetsPostMeAssetsGet,
  listPostRunsPostMeGet,
  type Options,
} from '../requests/sdk.gen'
import type {
  HealthHealthGetData,
  ListIconRunsIconMeGetData,
  ListPostAssetsPostMeAssetsGetData,
  ListPostRunsPostMeGetData,
} from '../requests/types.gen'
import * as Common from './common'

/**
 * Health
 */
export const healthHealthGetOptions = (
  clientOptions: Options<HealthHealthGetData, true> = {},
  queryKey?: Array<unknown>,
) =>
  queryOptions({
    queryKey: Common.UseHealthHealthGetKeyFn(clientOptions, queryKey),
    queryFn: ({ signal }) =>
      healthHealthGet({ ...clientOptions, signal, throwOnError: true }).then(
        (response) => response.data,
      ),
  })
/**
 * List Icon Runs
 */
export const listIconRunsIconMeGetOptions = (
  clientOptions: Options<ListIconRunsIconMeGetData, true> = {},
  queryKey?: Array<unknown>,
) =>
  queryOptions({
    queryKey: Common.UseListIconRunsIconMeGetKeyFn(clientOptions, queryKey),
    queryFn: ({ signal }) =>
      listIconRunsIconMeGet({ ...clientOptions, signal, throwOnError: true }).then(
        (response) => response.data,
      ),
  })
/**
 * List Post Runs
 */
export const listPostRunsPostMeGetOptions = (
  clientOptions: Options<ListPostRunsPostMeGetData, true> = {},
  queryKey?: Array<unknown>,
) =>
  queryOptions({
    queryKey: Common.UseListPostRunsPostMeGetKeyFn(clientOptions, queryKey),
    queryFn: ({ signal }) =>
      listPostRunsPostMeGet({ ...clientOptions, signal, throwOnError: true }).then(
        (response) => response.data,
      ),
  })
/**
 * List Post Assets
 */
export const listPostAssetsPostMeAssetsGetOptions = (
  clientOptions: Options<ListPostAssetsPostMeAssetsGetData, true> = {},
  queryKey?: Array<unknown>,
) =>
  queryOptions({
    queryKey: Common.UseListPostAssetsPostMeAssetsGetKeyFn(clientOptions, queryKey),
    queryFn: ({ signal }) =>
      listPostAssetsPostMeAssetsGet({
        ...clientOptions,
        signal,
        throwOnError: true,
      }).then((response) => response.data),
  })
