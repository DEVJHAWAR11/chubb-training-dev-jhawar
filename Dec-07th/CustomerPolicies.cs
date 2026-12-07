using System;
using System.Collections.Generic;
using System.Linq;

// Same idea as a primary key and foreign key, using C# lists
class Customer
{
    public int CustomerId { get; set; }   // primary key
    public string Name { get; set; } = "";
}

class Policy
{
    public int PolicyId { get; set; }     // primary key
    public string Type { get; set; } = "";
    public int CustomerId { get; set; }   // foreign key
}

class Program
{
    static void Main()
    {
        List<Customer> customers = new List<Customer>
        {
            new Customer { CustomerId = 1, Name = "Asha Rao" },
            new Customer { CustomerId = 2, Name = "Rahul Sen" },
            new Customer { CustomerId = 3, Name = "Meera Nair" }
        };

        List<Policy> policies = new List<Policy>
        {
            new Policy { PolicyId = 101, Type = "Health", CustomerId = 1 },
            new Policy { PolicyId = 102, Type = "Motor", CustomerId = 1 },
            new Policy { PolicyId = 103, Type = "Home", CustomerId = 2 }
        };

        var result = from p in policies
                     join c in customers on p.CustomerId equals c.CustomerId
                     select new { c.Name, p.PolicyId, p.Type };

        foreach (var row in result)
        {
            Console.WriteLine($"{row.Name} - {row.PolicyId} - {row.Type}");
        }
    }
}
