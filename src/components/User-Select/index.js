import template from './template.pug';
export default {
  props: {
    value: undefined,
    at: {
      default: () => []
    },
    bt: {
      default: () => []
    },
    usersAdmin: {
      type: String
    },
    multiple: false,
    placeholder: '',
    inputClass: '',
    required: false,
    role: {
      default: undefined
    },
    disabled: false
  },
  data() {
    return {
      timer: null,
      options: [],
      pValue: this.value,
      loading: false,
      searchTimer: false
    }
  },
  methods: {
    findSelected() {
      const v = this.pValue ? this.pValue.constructor === Array ? this.pValue : [this.pValue] : [];
      return new Promise((resolve, reject) => {
        if (!v.length) {
          resolve([]);
        } else {
          this.$root.axios.post(`https://favagateway.ir/new/v1/user`, {
            account_ids: v
          }).then(res => {
            resolve(res.data);
          }).catch(reject);
        }
      })
    },
    search(query = '') {
      const filter = []
      let q = ''
      if (this.$root.mobileChecker(query)) {
        filter.push({
          match: {
            "mobile_phone": this.$root.phoneFormatter(query)
          }
        })
      } else {
        q = query
      }
      if (this.at) {
        const at = typeof this.at === 'string' || typeof this.at === 'number' ? [this.at] : this.at
        if (at.length) {
          const should = []
          at.forEach(ats => {
            should.push({
              match: {
                "account_type": ats
              }
            })
          })
          filter.push({
            bool: {
              should: should
            }
          })
        }
      }
      if (this.bt) {
        const bt = typeof this.bt === 'string' || typeof this.bt === 'number' ? [this.bt] : this.bt
        if (bt.length) {
          const should = []
          bt.forEach(bts => {
            should.push({
              match: {
                "business_type": bts
              }
            })
          })
          filter.push({
            bool: {
              should: should
            }
          })
        }
      }
      if (this.role) {
        filter.push({
          match: {
            "_applications.roles": this.role
          }
        })
      }

      if (this.usersAdmin) {
        filter.push({
          bool: {
            must: [
              {
                match: {
                  'users.user_id': this.usersAdmin
                }
              },
              {
                bool: {
                  should: [
                    {
                      match: {
                        "users.role": "admin"
                      }
                    },
                    // {
                    //   match: {
                    //     "users.role": "finance"
                    //   }
                    // }
                  ]
                }
              }
            ]
          }
        })
      }

      return new Promise((resolve, reject) => {
        this.$root.axios.get(`https://favagateway.ir/new/v1/user/search?q=${q}`).then(res => {
          const ret = []
          res.data.forEach(rs => {
            if (rs.type !== 1) {
              return;
            }
            ret.push(rs.account)
          });
          resolve(ret)
        }).catch(reject);
      })
    },
    calcSelected() {
      this.findSelected().then(data => {
        this.options = [];
        this.options = this.options.concat(data.map(this.singleOption));
        this.loading = false;
      })
    },
    calcOptions(query = '') {
      this.loading = true;
      clearTimeout(this.searchTimer)
      this.searchTimer = setTimeout(() => {
        this.search(query).then(data => {
          this.options = [];
          this.options = this.options.concat(data.map(this.singleOption));
          this.findSelected().then(data => {
            this.options = this.options.concat(data.filter(item => this.options.map(opt => opt.value).indexOf(item._id) === -1).map(this.singleOption));
            this.loading = false;
          })

        })
      }, 1000)
    },
    singleOption(item) {
      return {
        text: `<div class="mini-img" ></div> ${item.name || item.username || item.mobile_phone || item._id}`,
        value: item._id
      }
    }
  },
  watch: {
    value(newValue) {
      this.pValue = newValue
    },
    pValue() {
      this.calcSelected();
    }
  },
  mounted() {
    this.calcSelected();
  },
  render: template.render
}
