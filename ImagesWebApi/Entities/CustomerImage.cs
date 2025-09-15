namespace ImagesWebApi.Entities
{
    public class CustomerImage
    {
        public int Id { get; set; }
        public string Base64Data { get; set; }
        public int CustomerId { get; set; }
        public Customer Customer { get; set; }
    }
}
