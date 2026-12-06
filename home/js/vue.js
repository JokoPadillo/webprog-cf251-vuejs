  const app = Vue.createApp({
   data() {
    return {
     message: "CSS and Java in their own folders/files"
    }
   }
  })
  
  app.mount('#app')

  const pic = Vue.createApp({
   data() {
    return {
      manyFoods: [
        {name: 'Burrito', url: 'https://i.redd.it/ytuu8rdww62a1.png'},
        {name: 'Salad', url: 'https://i.redd.it/ytuu8rdww62a1.png'},
        {name: 'Cake', url: 'https://i.redd.it/ytuu8rdww62a1.png'},
        {name: 'Soup', url: 'https://i.redd.it/ytuu8rdww62a1.png'},
        {name: 'Fish', url: 'https://i.redd.it/ytuu8rdww62a1.png'},
        {name: 'Pizza', url: 'https://i.redd.it/ytuu8rdww62a1.png'},
        {name: 'Rice', url: 'https://i.redd.it/ytuu8rdww62a1.png'}
      ]
    }
   }
  })
  
  app.mount('#pic')
