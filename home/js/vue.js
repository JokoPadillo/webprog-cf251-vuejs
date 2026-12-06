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
        {name: 'Burrito', url: 'https://i.pinimg.com/736x/91/b6/37/91b637bf55ae4be22c4bc8ecb19a7f79.jpg'},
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
