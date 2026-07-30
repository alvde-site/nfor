type TNforBdApi = {
  baseUrl: string;
};

class NforBdApi {
  _baseUrl: string;

  constructor({ baseUrl }: TNforBdApi) {
    this._baseUrl = baseUrl;
  }

  getBdData() {
    return fetch(`${this._baseUrl}`);
  }
}

export const NforBdApiSet = new NforBdApi({
  baseUrl:
    'https://script.google.com/macros/s/AKfycbxvqkL4x1AyfyfSLH7gp978iciOuCZnw4p-suh7XVJH87xtrWjCaBtXc5Ic_FPSn6YgIA/exec?action=getTasks',
});
