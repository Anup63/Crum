namespace Crum.Controllers.Model
{
    public class ReadRecordResponse

    {
        public bool IsSuccess { get; set; }
        public string? Message { get; set; }

        public List<ReadRecordData>? readRecordData { get; set; }

    



    }
    public class ReadRecordData
    {

        public string? Name { get; set; }
        public int Age { get; set; }
    }

}
