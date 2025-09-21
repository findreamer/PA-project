export const RESPONSE_SUCCESS_CODE = 200;

export const RESPONSE_SUCCESS_MSG = 'success';

/**
 * @description:  contentType
 */
export enum ContentTypeEnum {
  // json
  JSON = 'application/json;charset=UTF-8',
  // form-data qs
  FORM_URLENCODED = 'application/x-www-form-urlencoded;charset=UTF-8',
  // form-data  upload
  FORM_DATA = 'multipart/form-data;charset=UTF-8',
}

export const RESPONSE_CODE_MSG = {
  200: '请求成功',
  201: '创建成功',
  400: '请求参数错误',
  401: '未授权',
  403: '禁止访问',
  404: '请求资源不存在',
  405: '请求方法不允许',
  429: '请求过于频繁',
  500: '服务器异常',
  502: '网关错误',
  503: '服务不可用',
  504: '网关超时',
  600: '业务逻辑错误',
  601: '信息已存在',
};
